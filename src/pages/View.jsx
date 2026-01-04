import { Box, Typography } from '@mui/material'
import React from 'react'
import ExpenseTable from '../Components/Table'
import FloatingAddButton from '../Components/FloatingAdd'
import { useState } from 'react'
import axios from 'axios'
import { use } from 'react'
import { useEffect } from 'react'
import { baseUrl } from '../api'

export default function View() {
  const[allExpense,setAllExpense]=useState([])
    const fetchAllExpenses=async()=>{
      try {
        const res=await axios.get(`${baseUrl}/api/expense/view-all`)
        // console.log(res.data);
        if (res.data.success) {
          setAllExpense(res.data.expenses);
        } else {
          
        }
      } catch (error) {
        console.log(error)
      }
    };
    // useEffect(artrowfunction ,dependency);
    useEffect(()=>{
      fetchAllExpenses();
    },[]);
    // console.log(allExpense);
  return (
    <Box>
        <Box sx={{textAlign:"center"}}>
            <Typography varient="h4">Expenses list</Typography>
        </Box>
        <Box sx={{p:"2"}}>
            <ExpenseTable allExpense={allExpense} fetchAllExpenses={fetchAllExpenses}/>
        </Box>
        <FloatingAddButton></FloatingAddButton>
    </Box>
  )
}
