// import React,{
//  useEffect,
//  useState
// }
// from "react";

// import axios from "axios";

// import {
//  Table,
//  TableBody,
//  TableCell,
//  TableContainer,
//  TableHead,
//  TableRow,
//  Paper,
//  Button,
//  Typography
// }
// from "@mui/material";

// import { useNavigate }
// from "react-router-dom";

// const PendingRadiologyOrders = () => {

//  const [orders,setOrders] =
//  useState([]);

//  const navigate =
//  useNavigate();

//  const BASE_URL =
//  process.env.REACT_APP_BASE_URL;

//  useEffect(()=>{

//    fetchOrders();

//  },[]);

// //  const fetchOrders =
// //  async()=>{

// //    try{

// //      const token =
// //      localStorage.getItem("jwt");

// //      const res =
// //      await axios.get(
// //        `${BASE_URL}/api/radiology/orders`,
// //        {
// //          headers:{
// //            Authorization:
// //            `Bearer ${token}`
// //          }
// //        }
// //      );

// //      setOrders(res.data);

// //    }
// //    catch(err){

// //      console.log(err);

// //    }

// //  };


// const fetchOrders =
// async()=>{

//   try{

//     const token =
//     localStorage.getItem("jwt");

//     const res =
//     await axios.get(
//       `${BASE_URL}/api/radiology/orders`,
//       {
//         headers:{
//           Authorization:`Bearer ${token}`
//         }
//       }
//     );

//     console.log("Orders:", res.data);

//     setOrders(res.data);

//   }
//   catch(err){

//     console.log("Status:", err.response?.status);
//     console.log("Response:", err.response?.data);
//     console.log(err);

//   }

// };


// console.log("orders state:", orders);
// console.log("orders length:", orders.length);

//  return(

//  <>

//  <Typography
//  variant="h5"
//  sx={{mb:3}}
//  >
//  Pending Radiology Orders
//  </Typography>

//  <Typography variant="h6" color="primary">
//   Total Orders: {orders.length}
// </Typography>

//  <TableContainer
//  component={Paper}
//  >
//    <Table>

//      <TableHead>

//        <TableRow>

//          <TableCell>
//            Patient
//          </TableCell>

//          <TableCell>
//            Doctor
//          </TableCell>

//          <TableCell>
//            Test
//          </TableCell>

//          <TableCell>
//            Status
//          </TableCell>

//          <TableCell>
//            Action
//          </TableCell>

//        </TableRow>

//      </TableHead>

//      <TableBody>

//        {
//          orders.map(order=>(

//          <TableRow
//          key={order._id}
//          >

//            <TableCell>
//              {
//                order.patientId?.fullName
//              }
//            </TableCell>

//            <TableCell>
//              {
//                order.doctorId?.userId?.name
//              }
//            </TableCell>

//            <TableCell>
//              {order.testType}
//            </TableCell>

//            <TableCell>
//              {order.status}
//            </TableCell>

//            <TableCell>

//              <Button
//              variant="contained"
//              onClick={()=>
//                navigate(
//                  `/radiology-report/${order._id}`
//                )
//              }
//              >
//                Add Report
//              </Button>

//            </TableCell>

//          </TableRow>

//          ))
//        }

//      </TableBody>

//    </Table>
//  </TableContainer>

//  </>

//  );
// };

// export default PendingRadiologyOrders;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./PendingRadiologyOrders.css";

// (purana MUI version - ab use nahi ho raha, reference ke liye rakha hai)
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   Typography
// } from "@mui/material";

const PendingRadiologyOrders = () => {
  const [orders, setOrders] = useState([]);

  const navigate = useNavigate();

  const BASE_URL = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    fetchOrders();
  }, []);

  //  const fetchOrders =
  //  async()=>{
  //
  //    try{
  //
  //      const token =
  //      localStorage.getItem("jwt");
  //
  //      const res =
  //      await axios.get(
  //        `${BASE_URL}/api/radiology/orders`,
  //        {
  //          headers:{
  //            Authorization:
  //            `Bearer ${token}`
  //          }
  //        }
  //      );
  //
  //      setOrders(res.data);
  //
  //    }
  //    catch(err){
  //
  //      console.log(err);
  //
  //    }
  //
  //  };

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("jwt");

      const res = await axios.get(`${BASE_URL}/api/radiology/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Orders:", res.data);

      setOrders(res.data);
    } catch (err) {
      console.log("Status:", err.response?.status);
      console.log("Response:", err.response?.data);
      console.log(err);
    }
  };

  console.log("orders state:", orders);
  console.log("orders length:", orders.length);

  // Only used for badge colour; the status text shown is unchanged
  const statusClass = (status) =>
    `pro-status pro-status-${String(status || "")
      .toLowerCase()
      .replace(/[^a-z]+/g, "-")}`;

  return (
    <div className="pro-wrapper">
      <div className="pro-header">
        <h2>Pending Radiology Orders</h2>
        <span className="pro-count">
          {orders.length} {orders.length === 1 ? "order" : "orders"}
        </span>
      </div>

      <div className="pro-table-container">
        {/* roles keep table semantics when CSS changes display on small screens */}
        <table className="pro-table" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">Patient</th>
              <th role="columnheader" scope="col">Doctor</th>
              <th role="columnheader" scope="col">Test</th>
              <th role="columnheader" scope="col">Status</th>
              <th role="columnheader" scope="col">Action</th>
            </tr>
          </thead>

          <tbody role="rowgroup">
            {orders.length === 0 ? (
              <tr className="pro-empty-row" role="row">
                <td colSpan={5} className="pro-empty" role="cell">
                  No pending radiology orders.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} role="row">
                  <td data-label="Patient" role="cell">
                    {order.patientId?.fullName}
                  </td>

                  <td data-label="Doctor" role="cell">
                    {order.doctorId?.userId?.name}
                  </td>

                  <td data-label="Test" role="cell">
                    {order.testType}
                  </td>

                  <td data-label="Status" role="cell">
                    <span className={statusClass(order.status)}>
                      {order.status}
                    </span>
                  </td>

                  <td data-label="Action" role="cell">
                    <button
                      type="button"
                      className="pro-btn"
                      onClick={() => navigate(`/radiology-report/${order._id}`)}
                    >
                      Add Report
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // (purana MUI return - reference ke liye)
  // return(
  //  <>
  //  <Typography variant="h5" sx={{mb:3}}>
  //  Pending Radiology Orders
  //  </Typography>
  //
  //  <Typography variant="h6" color="primary">
  //   Total Orders: {orders.length}
  //  </Typography>
  //
  //  <TableContainer component={Paper}>
  //    <Table>
  //      <TableHead>
  //        <TableRow>
  //          <TableCell>Patient</TableCell>
  //          <TableCell>Doctor</TableCell>
  //          <TableCell>Test</TableCell>
  //          <TableCell>Status</TableCell>
  //          <TableCell>Action</TableCell>
  //        </TableRow>
  //      </TableHead>
  //      <TableBody>
  //        {orders.map(order=>(
  //          <TableRow key={order._id}>
  //            <TableCell>{order.patientId?.fullName}</TableCell>
  //            <TableCell>{order.doctorId?.userId?.name}</TableCell>
  //            <TableCell>{order.testType}</TableCell>
  //            <TableCell>{order.status}</TableCell>
  //            <TableCell>
  //              <Button
  //              variant="contained"
  //              onClick={()=> navigate(`/radiology-report/${order._id}`)}
  //              >
  //                Add Report
  //              </Button>
  //            </TableCell>
  //          </TableRow>
  //        ))}
  //      </TableBody>
  //    </Table>
  //  </TableContainer>
  //  </>
  //  );
};

export default PendingRadiologyOrders;