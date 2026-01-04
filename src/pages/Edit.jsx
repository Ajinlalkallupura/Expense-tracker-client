import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import { grey } from '@mui/material/colors'
import React, { use, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';
import { baseUrl } from '../api';
export default function Edit() {
  // const params=useParams();
  // console.log(params.id);
  const {id}=useParams();
  const navigate=useNavigate();
  const [formData,setFormData]=useState({
    title:"",
    amount:0,
    category:"",
  });
  const [isLoading,setIsLoading]=useState(false);
  //user is hook that is used to handle side efect to its components
  const fetchSingleExpense=async()=>{
    try {
      const res=await axios.get(`${baseUrl}/api/expense/view/${id}`);
      // console.log(res.data)
      if (res.data.success) {
        setFormData(res.data.expenseDetails);
      } else {
        toast.error(res.data.message);
      } 
    }
    catch (error) {
      console.log(error)
    }
  };
  useEffect(()=>{
    fetchSingleExpense();
  },[]);
  // console.log(allExpense);
  // console.log(formData);
  const handleSubmit=async()=>{
    // console.log(formData);
    setIsLoading(true);
    const res=await axios.put(`${baseUrl}/api/expense/edit/${id}`,formData);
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
