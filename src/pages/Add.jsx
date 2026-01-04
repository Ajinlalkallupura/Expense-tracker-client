import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import { grey } from '@mui/material/colors'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';
import { baseUrl } from '../api';
export default function Add() {
  const navigate=useNavigate();
  const [formData,setFormData]=useState({
    title:"",
    amount:0,
    category:"",
  });
  const [isLoading,setIsLoading]=useState(false);
  // console.log(formData);
  const handleSubmit=async()=>{
    // console.log(formData);
    setIsLoading(true);
     const res=await axios.post(`${baseUrl}/api/expense/insert`,formData);
    try {
      // console.log(res);
      if (res.data.success) {
        toast.success(res.data.message);
        setTimeout(()=>{
          navigate("/");

        },2000);
      } else {
        toast.error(res.data.message);
      }
    } 
    
    catch (error) {
      console.log("error");
    }finally{setTimeout(()=>{
      setIsLoading(false);
        },2000);
    }
  }
  return (
    <div>
        <Box>
            <Box sx={{textAlign:"center"}}>
                <Typography variant="h4">
                    Add Expense Statement
                </Typography>
            </Box>
            <Box sx={{backgroundColor:"orange",p:4,display:"flex",justifyContent:"center",alignContent:"center"}}>
                <Paper sx={{width:"70%",p:3}}>
                    <TextField value={formData.title}fullWidth onChange={(e)=>setFormData({...formData,title: e.target.value})}  
                    label="Enter Expense title" 
                    placeholder="enter expense Title"sx={{mb:2}}></TextField><br/>

                    <TextField value={formData.amount}fullWidth onChange={(e)=>setFormData({...formData,amount: e.target.value})}
                     label="Enter Expense amount"
                     placeholder="enter expense amount"sx={{mb:2}}></TextField>
        <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Select Expense category</InputLabel >
        <Select value={formData.category}
          onChange={(e)=>setFormData({...formData,category: e.target.value})}
          labelId="demo-simple-select-label"
          id="demo-simple-select"
        //   value={age}
          label="Select Expense Cateogry"
        //   onChange={handleChange}
        sx={{mb:2}}
        >
          <MenuItem value={"Transport"}>Transport</MenuItem>
          <MenuItem value={"Food"}>Food</MenuItem>
          <MenuItem value={"other"}>other</MenuItem>
        </Select>
      </FormControl>

                    <Button loading={isLoading} onClick={handleSubmit} sx={{mb:2}} variant="contained" fullWidth>Submit</Button>
                    <Button component={Link} to="/"  sx={{mb:2}}variant="contained" color="secondary"  fullWidth>View entries</Button>
                   
                </Paper>
            </Box>
        </Box>
    </div>
  )
}
