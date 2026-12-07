import React,{
 useState
}
from "react";

import axios from "axios";

import {
 Box,
 TextField,
 Button
}
from "@mui/material";

import {
 useParams,
 useNavigate
}
from "react-router-dom";

const RadiologyReport=()=>{

 const {id}=useParams();

 console.log("Params:", useParams());
console.log("ID:", id);

 const navigate=
 useNavigate();

 const [report,setReport]=
 useState("");

 const BASE_URL=
 process.env.REACT_APP_BASE_URL;

//  const saveReport=
//  async()=>{

//    const token=
//    localStorage.getItem("jwt");

//   //  await axios.put(

//   //    `${BASE_URL}/api/radiology/report/${id}`,

//   //    {
//   //      report,
//   //      status:"Completed"
//   //    },

//   //    {
//   //      headers:{
//   //        Authorization:
//   //        `Bearer ${token}`
//   //      }
//   //    }

//   //  );


//   await axios.put(
//   `${BASE_URL}/api/radiology/report/${id}`,
//   {
//     reportText: report
//   },
//   {
//     headers: {
//       Authorization: `Bearer ${token}`
//     }
//   }
// );
//    alert(
//     "Report Saved"
//    );

//    navigate(
//     "/radiology-dashboard"
//    );

//  };



const saveReport = async()=>{

 try{

   const token =
   localStorage.getItem("jwt");

   const response =
   await axios.put(
     `${BASE_URL}/api/radiology/report/${id}`,
     {
       reportText: report
     },
     {
       headers:{
         Authorization:`Bearer ${token}`
       }
     }
   );

   console.log("SUCCESS:",response.data);

   alert("Report Saved");

   navigate("/radiology-dashboard");

 }
 catch(err){

   console.log("FULL ERROR:",err);

   console.log(
     "SERVER ERROR:",
     err.response?.data
   );

   alert(
     err.response?.data?.message ||
     "Something went wrong"
   );
 }

};



 return(

 <Box>

   <TextField
    fullWidth
    multiline
    rows={10}
    label="Radiology Report"
    value={report}
    onChange={(e)=>
      setReport(
       e.target.value
      )
    }
   />

   <Button
    sx={{mt:2}}
    variant="contained"
    onClick={saveReport}
   >
    Complete Report
   </Button>

 </Box>

 );

};

export default RadiologyReport;