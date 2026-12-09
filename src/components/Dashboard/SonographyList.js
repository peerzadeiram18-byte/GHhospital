// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//   Table, TableBody, TableCell, TableContainer,
//   TableHead, TableRow, Paper, IconButton,
//   Dialog, DialogTitle, DialogContent, DialogActions, Button
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import { toast, ToastContainer } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';


// import DeleteIcon from '@mui/icons-material/Delete';

// const ViewSonography = () => {

//   const [records, setRecords] = useState([]);
//   const [filteredRecords, setFilteredRecords] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const navigate = useNavigate();

//   // ✅ FETCH (FIXED LIKE ANESTHESIA)
//    const fetchAll = async () => {
//     const token = localStorage.getItem('jwt');

//     try {
//       const res = await axios.get(
//         `${BASE_URL}/api/sonography`,
//         {
//           headers: { Authorization: `Bearer ${token}` }
//         }
//       );

//       setRecords(res.data || []);
//       setFilteredRecords(res.data || []);

//     } 
    
//     catch (err) {
//   console.error("FETCH ERROR:", err.response?.data || err.message);
//   toast.error('Failed to fetch sonography');
// }

//     // catch {
//     //   toast.error('Failed to fetch sonography');
//     // }
    
//     finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAll();
//   }, []);


//   // ✅ SEARCH
//   useEffect(() => {
//     const lower = searchTerm.toLowerCase();

//     const filtered = records.filter(r =>
//       r?.patientId?.fullName?.toLowerCase().includes(lower)
//     );

//     setFilteredRecords(filtered);
//   }, [searchTerm, records]);

//   const handleOpenDialog = (record) => {
//     setSelectedRecord(record);
//     setDialogOpen(true);
//   };

//   const handleCloseDialog = () => {
//     setDialogOpen(false);
//     setSelectedRecord(null);
//   };




//   // ✅ DELETE RECORD
// const handleDelete = async (id) => {

//   const confirmDelete = window.confirm(
//     "Are you sure you want to delete this sonography record?"
//   );

//   if (!confirmDelete) return;

//   try {

//     const token = localStorage.getItem("jwt");

//     await axios.delete(
//       `${BASE_URL}/api/sonography/${id}`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     // ✅ REMOVE FROM UI
//     const updatedRecords = records.filter(
//       (item) => item._id !== id
//     );

//     setRecords(updatedRecords);
//     setFilteredRecords(updatedRecords);

//     toast.success("Sonography record deleted successfully");

//     // ✅ CLOSE DIALOG
//     handleCloseDialog();

//   } catch (err) {

//     console.error(
//       "DELETE ERROR:",
//       err.response?.data || err.message
//     );

//     toast.error("Failed to delete record");
//   }
// };

//   // ✅ PRINT REPORT
// // const printReport = (record) => {
// //   const printWindow = window.open("", "_blank");

// //   printWindow.document.write(`
// //     <html>
// //       <head>
// //         <title>Sonography Report</title>

// //         <style>
// //           body {
// //             font-family: Arial;
// //             padding: 30px;
// //           }

// //           h1 {
// //             text-align: center;
// //             margin-bottom: 30px;
// //           }

// //           .section {
// //             margin-bottom: 15px;
// //           }

// //           .label {
// //             font-weight: bold;
// //           }

// //           .report-box {
// //             border: 1px solid #ccc;
// //             padding: 15px;
// //             margin-top: 10px;
// //             min-height: 120px;
// //           }
// //         </style>
// //       </head>

// //       <body>
// //         <h1>Sonography Report</h1>

// //         <div class="section">
// //           <span class="label">Patient:</span>
// //           ${record.patientId?.fullName || "N/A"}
// //         </div>

// //         <div class="section">
// //           <span class="label">Scan Type:</span>
// //           ${record.scanType || "N/A"}
// //         </div>

// //         <div class="section">
// //           <span class="label">Start Date:</span>
// //           ${
// //             record.startDate
// //               ? new Date(record.startDate).toLocaleString()
// //               : "N/A"
// //           }
// //         </div>

// //         <div class="section">
// //           <span class="label">End Date:</span>
// //           ${
// //             record.endDate
// //               ? new Date(record.endDate).toLocaleString()
// //               : "N/A"
// //           }
// //         </div>

// //         <div class="section">
// //           <span class="label">Cost:</span>
// //           ₹${record.cost || 0}
// //         </div>

// //         <div class="section">
// //           <span class="label">Payment Status:</span>
// //           ${record.paymentStatus || "N/A"}
// //         </div>

// //         <div class="section">
// //           <span class="label">Manual Charge:</span>
// //           ${record.manualChargeId?.itemName || "N/A"}
// //         </div>

// //         <div class="section">
// //           <span class="label">Report:</span>

// //           <div class="report-box">
// //             ${record.report || "No Report"}
// //           </div>
// //         </div>

// //       </body>
// //     </html>
// //   `);

// //   printWindow.document.close();

// //   // ✅ PRINT
// //   printWindow.print();
// // };


// // ✅ BEAUTIFUL PRINT REPORT
// const printReport = (record) => {

//   const printWindow = window.open("", "_blank");

//   printWindow.document.write(`
//     <html>
//       <head>
//         <title>Sonography Report</title>

//         <style>

//           *{
//             margin:0;
//             padding:0;
//             box-sizing:border-box;
//           }

//           body{
//             font-family: Arial, sans-serif;
//             padding:40px;
//             color:#222;
//             background:#fff;
//           }

//           .report-container{
//             border:2px solid #1976d2;
//             border-radius:12px;
//             overflow:hidden;
//           }

//           /* HEADER */
//           .header{
//             background:#1976d2;
//             color:white;
//             padding:25px;
//             text-align:center;
//           }

//           .hospital-name{
//             font-size:30px;
//             font-weight:bold;
//             letter-spacing:1px;
//           }

//           .subtitle{
//             margin-top:5px;
//             font-size:14px;
//           }

//           /* TITLE */
//           .title{
//             text-align:center;
//             font-size:24px;
//             font-weight:bold;
//             margin:25px 0;
//             color:#1976d2;
//           }

//           /* INFO SECTION */
//           .content{
//             padding:0 30px 30px;
//           }

//           .info-grid{
//             display:grid;
//             grid-template-columns:1fr 1fr;
//             gap:18px;
//             margin-bottom:25px;
//           }

//           .info-box{
//             background:#f5f7fa;
//             padding:15px;
//             border-radius:10px;
//             border-left:5px solid #1976d2;
//           }

//           .label{
//             font-size:13px;
//             color:#666;
//             margin-bottom:5px;
//           }

//           .value{
//             font-size:17px;
//             font-weight:bold;
//             color:#111;
//           }

//           /* REPORT */
//           .report-section{
//             margin-top:20px;
//           }

//           .report-heading{
//             font-size:20px;
//             margin-bottom:10px;
//             color:#1976d2;
//             font-weight:bold;
//           }

//           .report-box{
//             border:1px solid #ccc;
//             border-radius:10px;
//             padding:20px;
//             min-height:150px;
//             line-height:1.8;
//             background:#fafafa;
//             font-size:16px;
//           }

//           /* FOOTER */
//           .footer{
//             margin-top:70px;
//             display:flex;
//             justify-content:space-between;
//             align-items:center;
//           }

//           .signature{
//             text-align:center;
//           }

//           .signature-line{
//             width:220px;
//             border-top:1px solid #000;
//             margin-bottom:8px;
//           }

//           .date{
//             font-size:14px;
//             color:#666;
//           }

//           @media print{
//             body{
//               padding:10px;
//             }

//             .report-container{
//               border:2px solid #000;
//             }
//           }

//         </style>
//       </head>

//       <body>

//         <div class="report-container">

//           <!-- HEADER -->
//           <div class="header">
//             <div class="hospital-name">
//               CARE CURE HOSPITAL
//             </div>

//             <div class="subtitle">
//               Sonography Department
//             </div>
//           </div>

//           <!-- TITLE -->
//           <div class="title">
//             SONOGRAPHY REPORT
//           </div>

//           <!-- CONTENT -->
//           <div class="content">

//             <div class="info-grid">

//               <div class="info-box">
//                 <div class="label">Patient Name</div>
//                 <div class="value">
//                   ${record.patientId?.fullName || "N/A"}
//                 </div>
//               </div>

//               <div class="info-box">
//                 <div class="label">Scan Type</div>
//                 <div class="value">
//                   ${record.scanType || "N/A"}
//                 </div>
//               </div>

//               <div class="info-box">
//                 <div class="label">Start Date</div>
//                 <div class="value">
//                   ${
//                     record.startDate
//                       ? new Date(record.startDate).toLocaleString()
//                       : "N/A"
//                   }
//                 </div>
//               </div>

//               <div class="info-box">
//                 <div class="label">End Date</div>
//                 <div class="value">
//                   ${
//                     record.endDate
//                       ? new Date(record.endDate).toLocaleString()
//                       : "N/A"
//                   }
//                 </div>
//               </div>

//               <div class="info-box">
//                 <div class="label">Cost</div>
//                 <div class="value">
//                   ₹${record.cost || 0}
//                 </div>
//               </div>

//               <div class="info-box">
//                 <div class="label">Payment Status</div>
//                 <div class="value">
//                   ${record.paymentStatus || "N/A"}
//                 </div>
//               </div>

//             </div>

//             <!-- REPORT -->
//             <div class="report-section">

//               <div class="report-heading">
//                 Report Details
//               </div>

//               <div class="report-box">
//                 ${record.report || "No Report Available"}
//               </div>

//             </div>

//             <!-- FOOTER -->
//             <div class="footer">

//               <div class="date">
//                 Printed On:
//                 ${new Date().toLocaleString()}
//               </div>

//               <div class="signature">
//                 <div class="signature-line"></div>
//                 <div>Doctor Signature</div>
//               </div>

//             </div>

//           </div>

//         </div>

//       </body>
//     </html>
//   `);

//   printWindow.document.close();

//   setTimeout(() => {
//     printWindow.print();
//   }, 500);
// };

//   // ✅ WHATSAPP
//   const sendWhatsApp = (record) => {
//     const phone = record.patientId?.contactNumber;

//     if (!phone) {
//       toast.error("Patient phone not available");
//       return;
//     }

//     const msg = `
// 📋 Sonography Report

// 👤 Patient: ${record.patientId?.fullName}
// 🧪 Scan: ${record.scanType}
// // 📊 Status: ${record.status}

// 📝 Report:
// ${record.report || "Pending"}
// `;

//     window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
//   };




//   // ✅ PRINT REPORT
// // const printReport = (record) => {

// //   const printWindow = window.open("", "_blank");

// //   printWindow.document.write(`
// //     <html>
// //       <head>
// //         <title>Sonography Report</title>

// //         <style>
// //           body{
// //             font-family: Arial;
// //             padding:40px;
// //           }

// //           h1{
// //             text-align:center;
// //             color:#1976d2;
// //           }

// //           .box{
// //             margin-bottom:15px;
// //             font-size:18px;
// //           }

// //           .label{
// //             font-weight:bold;
// //           }

// //           .report{
// //             border:1px solid #ccc;
// //             padding:15px;
// //             margin-top:10px;
// //             min-height:120px;
// //           }

// //           .footer{
// //             margin-top:50px;
// //             text-align:right;
// //           }
// //         </style>
// //       </head>

// //       <body>

// //         <h1>Care Cure Hospital</h1>

// //         <hr />

// //         <div class="box">
// //           <span class="label">Patient:</span>
// //           ${record.patientId?.fullName || "N/A"}
// //         </div>

// //         <div class="box">
// //           <span class="label">Scan Type:</span>
// //           ${record.scanType || "N/A"}
// //         </div>

// //         <div class="box">
// //           <span class="label">Start Date:</span>
// //           ${
// //             record.startDate
// //               ? new Date(record.startDate).toLocaleString()
// //               : "N/A"
// //           }
// //         </div>

// //         <div class="box">
// //           <span class="label">End Date:</span>
// //           ${
// //             record.endDate
// //               ? new Date(record.endDate).toLocaleString()
// //               : "N/A"
// //           }
// //         </div>

// //         <div class="box">
// //           <span class="label">Cost:</span>
// //           ₹${record.cost || 0}
// //         </div>

// //         <div class="box">
// //           <span class="label">Payment Status:</span>
// //           ${record.paymentStatus || "N/A"}
// //         </div>

// //         <div class="box">
// //           <span class="label">Report:</span>

// //           <div class="report">
// //             ${record.report || "No Report"}
// //           </div>
// //         </div>

// //         <div class="footer">
// //           <p>Doctor Signature</p>
// //         </div>

// //       </body>
// //     </html>
// //   `);

// //   printWindow.document.close();

// //   printWindow.focus();

// //   setTimeout(() => {
// //     printWindow.print();
// //   }, 500);
// // };


//   if (loading) return <div style={styles.center}>Loading...</div>;

//   return (
//     <div style={styles.container}>
//       <h2 style={styles.heading}>Sonography Records</h2>

//       {/* 🔍 SEARCH */}
//       <input
//         type="text"
//         placeholder="Search patient..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         style={styles.search}
//       />

//       {filteredRecords.length === 0 ? (
//         <p style={styles.center}>No records found</p>
//       ) : (
//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>👤 Patient</TableCell>
//                 <TableCell>🧪 Scan</TableCell>
//                 {/* <TableCell>📊 Status</TableCell> */}

//                    <TableCell>📅 Start Date</TableCell>
//                    <TableCell>📅 End Date</TableCell>

//                  <TableCell>💰 Cost</TableCell>        {/* ✅ NEW */}
//                  <TableCell>💳 Payment</TableCell>     {/* ✅ NEW */}
//                  <TableCell>🧾 Manual Charge</TableCell> {/* ✅ NEW */}   
//                 <TableCell align="center">Details</TableCell>
//                 <TableCell align="center">Action</TableCell>
                
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredRecords.map(record => (
//                 <TableRow key={record._id}>
//                   <TableCell>{record.patientId?.fullName || "N/A"}</TableCell>

//                   <TableCell>{record.scanType || "N/A"}</TableCell>



//                   <TableCell>
//   {record.startDate
//     ? new Date(record.startDate).toLocaleString()
//     : "N/A"}
// </TableCell>

// <TableCell>
//   {record.endDate
//     ? new Date(record.endDate).toLocaleString()
//     : "N/A"}
// </TableCell>

//       {/* ✅ Cost */}
//       <TableCell>₹{record.cost || 0}</TableCell>

//       {/* ✅ Payment Status */}
//       <TableCell>{record.paymentStatus || "N/A"}</TableCell>

//       {/* ✅ Manual Charge Name */}
//       <TableCell>
//         {record.manualChargeId?.itemName || "N/A"}
//       </TableCell>
//                   {/* <TableCell>
//                     <span style={{
//                       padding: "5px 10px",
//                       borderRadius: "20px",
//                       color: "#fff",
//                       background:
//                         record.status === "Completed" ? "green" :
//                         record.status === "Pending" ? "orange" : "gray"
//                     }}>
//                       {record.status}
//                     </span>
//                   </TableCell> */}

//                   {/* <TableCell>
//                     <IconButton onClick={() => handleOpenDialog(record)}>
//                       <ExpandMoreIcon />
//                     </IconButton>
//                   </TableCell> */}


//                   <TableCell align="center">
//   <IconButton
//     onClick={() => handleOpenDialog(record)}
//     color="primary"
//   >
//     <ExpandMoreIcon />
//   </IconButton>
// </TableCell>

// <TableCell align="center">
// <IconButton
//   onClick={() => handleDelete(record._id)}
//   sx={{
//     color: "red",
//     "&:hover": {
//       background: "#ffebee"
//     }
//   }}
// >
//   <DeleteIcon />
// </IconButton>
// </TableCell>


//                 </TableRow>
//               ))}
//             </TableBody>

//           </Table>
//         </TableContainer>
//       )}

//       {/* ✅ DETAILS DIALOG */}
//       <Dialog open={dialogOpen} onClose={handleCloseDialog} fullWidth>
//         <DialogTitle>📝 Sonography Details</DialogTitle>

//         <DialogContent>
//           {selectedRecord && (
//             <>
//               <p><strong>👤 Patient:</strong> {selectedRecord.patientId?.fullName}</p>
//               <p><strong>🧪 Scan:</strong> {selectedRecord.scanType}</p>
//               {/* <p><strong>📊 Status:</strong> {selectedRecord.status}</p> */}


//               <p>
//   <strong>📅 Start Date:</strong>{" "}
//   {selectedRecord.startDate
//     ? new Date(selectedRecord.startDate).toLocaleString()
//     : "N/A"}
// </p>

// <p>
//   <strong>📅 End Date:</strong>{" "}
//   {selectedRecord.endDate
//     ? new Date(selectedRecord.endDate).toLocaleString()
//     : "N/A"}
// </p>

//               <p><strong>💰 Cost:</strong> ₹{selectedRecord.cost || 0}</p>
// <p><strong>💳 Payment:</strong> {selectedRecord.paymentStatus}</p>
// <p><strong>🧾 Manual Charge:</strong> {selectedRecord.manualChargeId?.itemName || "N/A"}</p>
//               <p><strong>📝 Report:</strong> {selectedRecord.report || "N/A"}</p>

//               {/* ✅ COMPLETE BUTTON */}
//               {/* {selectedRecord.status !== "Completed" && (
//                 <Button
//                   onClick={() =>
//                     navigate(`/receptionist-dashboard/complete-scan/${selectedRecord._id}`)
//                   }
//                   variant="contained"
//                   sx={{ mr: 2 }}
//                 >
//                   Complete Scan
//                 </Button>
//               )} */}

//               {/* ✅ WHATSAPP */}
//               <Button
//                 onClick={() => sendWhatsApp(selectedRecord)}
//                 sx={{ background: "green", color: "#fff" }}
//               >
//                 WhatsApp
//               </Button>

// {/* ✅ PRINT */}


//               <Button
//   onClick={() => printReport(selectedRecord)}
//   sx={{
//     background: "#1976d2",
//     color: "#fff",
//     ml: 2
//   }}
// >
//   Print
// </Button>
//             </>
//           )}
//         </DialogContent>

//         <DialogActions>
//           <Button onClick={handleCloseDialog}>Close</Button>
//         </DialogActions>
//       </Dialog>

//       <ToastContainer />
//     </div>
//   );
// };

// export default ViewSonography;

// // 🎨 STYLES
// const styles = {
//   container: {
//     maxWidth: "900px",
//     margin: "2rem auto",
//     padding: "1rem"
//   },
//   heading: {
//     textAlign: "center",
//     marginBottom: "1rem"
//   },
//   search: {
//     width: "100%",
//     padding: "10px",
//     marginBottom: "1rem"
//   },
//   center: {
//     textAlign: "center",
//     marginTop: "2rem"
//   }
// };














































// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';
// // import {
// //   Table, TableBody, TableCell, TableContainer,
// //   TableHead, TableRow, Paper, IconButton,
// //   Dialog, DialogTitle, DialogContent, DialogActions, Button
// // } from '@mui/material';
// // import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// // import { toast, ToastContainer } from 'react-toastify';
// // import { useNavigate } from 'react-router-dom';

// // const ViewSonography = () => {

// //   const [records, setRecords] = useState([]);
// //   const [filteredRecords, setFilteredRecords] = useState([]);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [selectedRecord, setSelectedRecord] = useState(null);
// //   const [dialogOpen, setDialogOpen] = useState(false);
// //   const [loading, setLoading] = useState(true);

// //   const BASE_URL = process.env.REACT_APP_BASE_URL;
// //   const navigate = useNavigate();

// //   // ✅ FETCH DATA
// //   const fetchAll = async () => {
// //     const token = localStorage.getItem('jwt');

// //     try {
// //       const res = await axios.get(
// //         `${BASE_URL}/api/sonography`,
// //         {
// //           headers: { Authorization: `Bearer ${token}` }
// //         }
// //       );

// //       setRecords(res.data || []);
// //       setFilteredRecords(res.data || []);

// //     } 
    
// //     catch (err) {
// //   console.error("FETCH ERROR:", err.response?.data || err.message);
// //   toast.error('Failed to fetch sonography');
// // }

// //     // catch {
// //     //   toast.error('Failed to fetch sonography');
// //     // }
    
// //     finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAll();
// //   }, []);

// //   // ✅ SEARCH
// //   useEffect(() => {
// //     const lower = searchTerm.toLowerCase();

// //     const filtered = records.filter(r =>
// //       r?.patientId?.fullName?.toLowerCase().includes(lower)
// //     );

// //     setFilteredRecords(filtered);
// //   }, [searchTerm, records]);

// //   const handleOpenDialog = (record) => {
// //     setSelectedRecord(record);
// //     setDialogOpen(true);
// //   };

// //   const handleCloseDialog = () => {
// //     setDialogOpen(false);
// //     setSelectedRecord(null);
// //   };

// //   // ✅ WHATSAPP


// //   const sendWhatsApp = (record) => {
// //   const phone = record.patientId?.contactNumber;
// // //   const phone = record.patientId?.phone;

// //   if (!phone) {
// //     toast.error("Patient phone not available");
// //     return;
// //   }

// //   const msg = `
// // 📋 Sonography Report

// // 👤 Patient: ${record.patientId?.fullName}
// // 🧪 Scan: ${record.scanType}
// // 📊 Status: ${record.status}

// // 📝 Report:
// // ${record.report || "Pending"}

// // ${record.reportFile ? `📎 File: ${record.reportFile}` : ""}
// // `;

// //   window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
// // };


// // //   const sendWhatsApp = (record) => {
// // //     const msg = `
// // // Patient: ${record.patientId?.fullName}
// // // Scan: ${record.scanType}
// // // Status: ${record.status}
// // // Report: ${record.report || "Pending"}
// // // `;

// // //     window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`);
// // //   };

// //   if (loading) return <p>Loading...</p>;

// //   return (
// //     <div style={styles.container}>
// //       <h2 style={styles.heading}>Sonography Records</h2>

// //       {/* 🔍 SEARCH */}
// //       <input
// //         type="text"
// //         placeholder="Search patient..."
// //         value={searchTerm}
// //         onChange={(e) => setSearchTerm(e.target.value)}
// //         style={styles.searchInput}
// //       />

// //       <TableContainer component={Paper}>
// //         <Table>
// //           <TableHead>
// //             <TableRow>
// //               <TableCell>Patient</TableCell>
// //               <TableCell>Scan</TableCell>
// //               <TableCell>Status</TableCell>
// //               <TableCell>Details</TableCell>
// //             </TableRow>
// //           </TableHead>

// //           <TableBody>
// //             {filteredRecords.map(record => (
// //               <TableRow key={record._id}>
// //                 <TableCell>{record.patientId?.fullName}</TableCell>
// //                 <TableCell>{record.scanType}</TableCell>
// //                 {/* <TableCell>{record.status}</TableCell> */}

// //                 <TableCell>
// //   <span style={{
// //     padding: "5px 10px",
// //     borderRadius: "20px",
// //     color: "#fff",
// //     background:
// //       record.status === "Completed" ? "green" :
// //       record.status === "Pending" ? "orange" : "gray"
// //   }}>
// //     {record.status}
// //   </span>
// // </TableCell>

// //                 <TableCell>
// //                   <IconButton onClick={() => handleOpenDialog(record)}>
// //                     <ExpandMoreIcon />
// //                   </IconButton>
// //                 </TableCell>
// //               </TableRow>
// //             ))}
// //           </TableBody>

// //         </Table>
// //       </TableContainer>

// //       {/* ✅ DIALOG */}
// //       <Dialog open={dialogOpen} onClose={handleCloseDialog} fullWidth>
// //         <DialogTitle>Sonography Details</DialogTitle>

// //         <DialogContent>
// //           {selectedRecord && (
// //             <>
// //               <p><strong>Patient:</strong> {selectedRecord.patientId?.fullName}</p>
// //               <p><strong>Scan:</strong> {selectedRecord.scanType}</p>
// //               <p><strong>Status:</strong> {selectedRecord.status}</p>
// //               <p><strong>Report:</strong> {selectedRecord.report || "N/A"}</p>

// //               {/* ✅ COMPLETE */}
// //               {selectedRecord.status !== "Completed" && (
// //                 <Button
// //                   onClick={() =>
// //                     navigate(`/receptionist-dashboard/complete-scan/${selectedRecord._id}`)
// //                   }
// //                   variant="contained"
// //                   style={{ marginRight: "10px" }}
// //                 >
// //                   Complete Scan
// //                 </Button>
// //               )}

// //               {/* ✅ WHATSAPP */}
// //               <Button
// //                 onClick={() => sendWhatsApp(selectedRecord)}
// //                 style={{ background: "green", color: "#fff" }}
// //               >
// //                 WhatsApp
// //               </Button>
// //             </>
// //           )}
// //         </DialogContent>

// //         <DialogActions>
// //           <Button onClick={handleCloseDialog}>Close</Button>
// //         </DialogActions>
// //       </Dialog>

// //       <ToastContainer />
// //     </div>
// //   );
// // };

// // export default ViewSonography;

// // // 🎨 STYLE
// // const styles = {
// //   container: {
// //     maxWidth: '900px',
// //     margin: '2rem auto'
// //   },
// //   heading: {
// //     textAlign: 'center'
// //   },
// //   searchInput: {
// //     width: '100%',
// //     padding: '10px',
// //     marginBottom: '1rem'
// //   }
// // };


import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { toast, ToastContainer } from "react-toastify";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PrintRoundedIcon from "@mui/icons-material/PrintRounded";

import "./SonographyList.css";

const formatDate = (d) => (d ? new Date(d).toLocaleString() : "N/A");

const paymentClass = (status) => {
  const s = (status || "").toLowerCase();
  if (s === "paid") return "sl-badge sl-badge-paid";
  if (s === "pending") return "sl-badge sl-badge-pending";
  return "sl-badge sl-badge-neutral";
};

const SonographyList = () => {
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const BASE_URL = process.env.REACT_APP_BASE_URL;

  // =========================
  // FETCH
  // =========================
  const fetchAll = async () => {
    const token = localStorage.getItem("jwt");

    try {
      const res = await axios.get(`${BASE_URL}/api/sonography`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRecords(res.data || []);
      setFilteredRecords(res.data || []);
    } catch (err) {
      console.error("FETCH ERROR:", err.response?.data || err.message);
      toast.error("Failed to fetch sonography");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =========================
  // SEARCH
  // =========================
  useEffect(() => {
    const lower = searchTerm.toLowerCase();

    const filtered = records.filter((r) =>
      r?.patientId?.fullName?.toLowerCase().includes(lower)
    );

    setFilteredRecords(filtered);
  }, [searchTerm, records]);

  const handleOpenDialog = (record) => {
    setSelectedRecord(record);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedRecord(null);
  };

  // =========================
  // DELETE RECORD
  // =========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this sonography record?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("jwt");

      await axios.delete(`${BASE_URL}/api/sonography/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // REMOVE FROM UI
      const updatedRecords = records.filter((item) => item._id !== id);

      setRecords(updatedRecords);
      setFilteredRecords(updatedRecords);

      toast.success("Sonography record deleted successfully");

      // CLOSE DIALOG
      handleCloseDialog();
    } catch (err) {
      console.error("DELETE ERROR:", err.response?.data || err.message);
      toast.error("Failed to delete record");
    }
  };

  // =========================
  // PRINT REPORT
  // =========================
  const printReport = (record) => {
    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
    <html>
      <head>
        <title>Sonography Report</title>

        <style>
          *{ margin:0; padding:0; box-sizing:border-box; }

          body{
            font-family: Arial, sans-serif;
            padding:40px;
            color:#222;
            background:#fff;
          }

          .report-container{
            border:2px solid #087f5b;
            border-radius:12px;
            overflow:hidden;
          }

          .header{
            background:#064e3b;
            color:white;
            padding:25px;
            text-align:center;
          }

          .hospital-name{
            font-size:30px;
            font-weight:bold;
            letter-spacing:1px;
          }

          .subtitle{ margin-top:5px; font-size:14px; }

          .title{
            text-align:center;
            font-size:24px;
            font-weight:bold;
            margin:25px 0;
            color:#087f5b;
          }

          .content{ padding:0 30px 30px; }

          .info-grid{
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:18px;
            margin-bottom:25px;
          }

          .info-box{
            background:#f4f8f6;
            padding:15px;
            border-radius:10px;
            border-left:5px solid #087f5b;
          }

          .label{ font-size:13px; color:#666; margin-bottom:5px; }
          .value{ font-size:17px; font-weight:bold; color:#111; }

          .report-section{ margin-top:20px; }

          .report-heading{
            font-size:20px;
            margin-bottom:10px;
            color:#087f5b;
            font-weight:bold;
          }

          .report-box{
            border:1px solid #ccc;
            border-radius:10px;
            padding:20px;
            min-height:150px;
            line-height:1.8;
            background:#fafafa;
            font-size:16px;
          }

          .footer{
            margin-top:70px;
            display:flex;
            justify-content:space-between;
            align-items:center;
          }

          .signature{ text-align:center; }

          .signature-line{
            width:220px;
            border-top:1px solid #000;
            margin-bottom:8px;
          }

          .date{ font-size:14px; color:#666; }

          @media print{
            body{ padding:10px; }
            .report-container{ border:2px solid #000; }
            .header{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }
          }
        </style>
      </head>

      <body>
        <div class="report-container">

          <div class="header">
            <div class="hospital-name">CARE CURE HOSPITAL</div>
            <div class="subtitle">Sonography Department</div>
          </div>

          <div class="title">SONOGRAPHY REPORT</div>

          <div class="content">

            <div class="info-grid">

              <div class="info-box">
                <div class="label">Patient Name</div>
                <div class="value">${record.patientId?.fullName || "N/A"}</div>
              </div>

              <div class="info-box">
                <div class="label">Scan Type</div>
                <div class="value">${record.scanType || "N/A"}</div>
              </div>

              <div class="info-box">
                <div class="label">Start Date</div>
                <div class="value">
                  ${record.startDate ? new Date(record.startDate).toLocaleString() : "N/A"}
                </div>
              </div>

              <div class="info-box">
                <div class="label">End Date</div>
                <div class="value">
                  ${record.endDate ? new Date(record.endDate).toLocaleString() : "N/A"}
                </div>
              </div>

              <div class="info-box">
                <div class="label">Cost</div>
                <div class="value">₹${record.cost || 0}</div>
              </div>

              <div class="info-box">
                <div class="label">Payment Status</div>
                <div class="value">${record.paymentStatus || "N/A"}</div>
              </div>

            </div>

            <div class="report-section">
              <div class="report-heading">Report Details</div>
              <div class="report-box">
                ${record.report || "No Report Available"}
              </div>
            </div>

            <div class="footer">
              <div class="date">Printed On: ${new Date().toLocaleString()}</div>

              <div class="signature">
                <div class="signature-line"></div>
                <div>Doctor Signature</div>
              </div>
            </div>

          </div>
        </div>
      </body>
    </html>
  `);

    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  // =========================
  // WHATSAPP
  // =========================
  const sendWhatsApp = (record) => {
    const phone = record.patientId?.contactNumber;

    if (!phone) {
      toast.error("Patient phone not available");
      return;
    }

    const msg = `
📋 Sonography Report

👤 Patient: ${record.patientId?.fullName}
🧪 Scan: ${record.scanType}

📝 Report:
${record.report || "Pending"}
`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
  };

  if (loading) return <div className="sl-state">Loading...</div>;

  return (
    <div className="sl-root">
      {/* HEADER */}
      <div className="sl-header">
        <div className="sl-header-text">
          <h2>Sonography Records</h2>
          <p>
            {filteredRecords.length}{" "}
            {filteredRecords.length === 1 ? "record" : "records"}
          </p>
        </div>

        <div className="sl-search">
          <SearchRoundedIcon className="sl-search-icon" />
          <input
            type="text"
            placeholder="Search patient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredRecords.length === 0 ? (
        <div className="sl-state">No records found</div>
      ) : (
        <div className="sl-table-wrap">
          <table className="sl-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Scan</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Cost</th>
                <th>Payment</th>
                <th>Manual Charge</th>
                <th className="sl-center">Details</th>
                <th className="sl-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record._id}>
                  <td data-label="Patient" className="sl-strong">
                    {record.patientId?.fullName || "N/A"}
                  </td>

                  <td data-label="Scan">{record.scanType || "N/A"}</td>

                  <td data-label="Start Date">{formatDate(record.startDate)}</td>

                  <td data-label="End Date">{formatDate(record.endDate)}</td>

                  <td data-label="Cost" className="sl-strong">
                    ₹{record.cost || 0}
                  </td>

                  <td data-label="Payment">
                    <span className={paymentClass(record.paymentStatus)}>
                      {record.paymentStatus || "N/A"}
                    </span>
                  </td>

                  <td data-label="Manual Charge">
                    {record.manualChargeId?.itemName || "N/A"}
                  </td>

                  <td data-label="Details" className="sl-center">
                    <button
                      type="button"
                      className="sl-icon-btn"
                      aria-label="View details"
                      onClick={() => handleOpenDialog(record)}
                    >
                      <ExpandMoreRoundedIcon />
                    </button>
                  </td>

                  <td data-label="Action" className="sl-center">
                    <button
                      type="button"
                      className="sl-icon-btn sl-icon-btn-danger"
                      aria-label="Delete record"
                      onClick={() => handleDelete(record._id)}
                    >
                      <DeleteOutlineRoundedIcon />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* DETAILS DIALOG */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
        classes={{ paper: "sl-dialog-paper" }}
      >
        <DialogTitle className="sl-dialog-title">Sonography Details</DialogTitle>

        <DialogContent className="sl-dialog-content">
          {selectedRecord && (
            <>
              <div className="sl-detail-grid">
                <div className="sl-detail">
                  <span>Patient</span>
                  <strong>{selectedRecord.patientId?.fullName || "N/A"}</strong>
                </div>

                <div className="sl-detail">
                  <span>Scan</span>
                  <strong>{selectedRecord.scanType || "N/A"}</strong>
                </div>

                <div className="sl-detail">
                  <span>Start Date</span>
                  <strong>{formatDate(selectedRecord.startDate)}</strong>
                </div>

                <div className="sl-detail">
                  <span>End Date</span>
                  <strong>{formatDate(selectedRecord.endDate)}</strong>
                </div>

                <div className="sl-detail">
                  <span>Cost</span>
                  <strong>₹{selectedRecord.cost || 0}</strong>
                </div>

                <div className="sl-detail">
                  <span>Payment</span>
                  <strong>{selectedRecord.paymentStatus || "N/A"}</strong>
                </div>

                <div className="sl-detail sl-detail-full">
                  <span>Manual Charge</span>
                  <strong>{selectedRecord.manualChargeId?.itemName || "N/A"}</strong>
                </div>
              </div>

              <div className="sl-report">
                <span>Report</span>
                <p>{selectedRecord.report || "N/A"}</p>
              </div>

              <div className="sl-dialog-actions-inline">
                <button
                  type="button"
                  className="sl-btn sl-btn-whatsapp"
                  onClick={() => sendWhatsApp(selectedRecord)}
                >
                  <WhatsAppIcon fontSize="small" />
                  WhatsApp
                </button>

                <button
                  type="button"
                  className="sl-btn sl-btn-primary"
                  onClick={() => printReport(selectedRecord)}
                >
                  <PrintRoundedIcon fontSize="small" />
                  Print
                </button>
              </div>
            </>
          )}
        </DialogContent>

        <DialogActions className="sl-dialog-actions">
          <button type="button" className="sl-btn sl-btn-ghost" onClick={handleCloseDialog}>
            Close
          </button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </div>
  );
};

export default SonographyList;