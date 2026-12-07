// import React, { useState, useEffect ,useRef} from 'react';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import {
//   Dialog, DialogTitle, DialogContent, DialogActions,
//   Button
// } from '@mui/material';
// import useMediaQuery from '@mui/material/useMediaQuery';
// import "./BillPaymentHistory.css";

// export default function BillPaymentHistory() {
//   const [patients, setPatients] = useState([]);
//   const [selectedPatient, setSelectedPatient] = useState('');
//   const [bills, setBills] = useState([]);
//   const [selectedBill, setSelectedBill] = useState(null);
//   const [payments, setPayments] = useState([]);
//   const [error, setError] = useState('');
//   const [openDialog, setOpenDialog] = useState(false);
// const printRef = useRef(null);
//   const token = localStorage.getItem('jwt');
//   const headers = { Authorization: `Bearer ${token}` };
//   const BASE_URL = process.env.REACT_APP_BASE_URL;
// const isMobile = useMediaQuery('(max-width:600px)');

//   useEffect(() => {
//     const fetchPatients = async () => {
//       try {
//         const patientRes = await axios.get(`${BASE_URL}/api/receptionist/patients`, { headers });
//         // const allPatients = patientRes.data.patients;
//         // const admittedPatients = [];

//         // for (const patient of allPatients) {
//         //   const res = await axios.get(`${BASE_URL}/api/ipd/admissions/${patient._id}`, { headers });
//         //   const admissions = res.data.admissions || [];
//         //   if (admissions.some(adm => adm.status === 'Admitted')) {
//         //     admittedPatients.push(patient);
//         //   }
//         // }

//     setPatients(patientRes.data.patients || []);
//       } catch {
//         toast.error('Failed to load patients');
//       }
//     };

//     fetchPatients();
//   }, []);

//   useEffect(() => {
//     if (!selectedPatient) return setBills([]);
//     axios.get(`${BASE_URL}/api/billing/bills/patient/${selectedPatient}`, { headers })
//       .then(res => setBills(res.data.bills))
//       .catch(() => setError('Could not load bills'));
//   }, [selectedPatient]);

//   const handleBillClick = async (bill) => {
//     setSelectedBill(bill);
//     try {
//       const res = await axios.get(`${BASE_URL}/api/billing/payments/${bill._id}`, { headers });
//       setPayments(res.data.payments);
//     } catch {
//       setError('Could not load payments');
//     }
//     setOpenDialog(true);
//   };
//   const handlePrint = () => {
//   if (!printRef.current) return;
//   const printContents = printRef.current.innerHTML;
//   const newWindow = window.open('', '', 'width=900,height=700');
//   newWindow.document.write(`
//     <html>
//       <head>
//         <title>Bill & Payment History</title>
//         <style>
//           body { font-family: Arial, sans-serif; padding: 20px; }
//           table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; }
//           th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
//           th { background-color: #f5f5f5; }
//           h2, h3, h4 { margin-top: 1rem; }
//           .payment-card { border:1px solid #ccc; padding:8px; margin-bottom:8px; border-radius:6px; }
//         </style>
//       </head>
//       <body>
//         ${printContents}
//       </body>
//     </html>
//   `);
//   newWindow.document.close();
//   newWindow.print();
// };

//   return (
//     // <div style={{ padding: '1.5rem', fontFamily: 'Arial, sans-serif' }}>

//     <div className="bill-history-page">
//   <div className="bill-history-card">
//       {/* <h2>Patient Bill & Payment History</h2> */}
//       <div className="bill-header">
//   <h2>Patient Bill & Payment History</h2>
//   <p>View all generated bills and payment records</p>
// </div>

//       {/* <label><strong>Patient:</strong></label> */}


// <div className="patient-select-section">
//   <label>Select Patient</label>

//       <select

      
//         value={selectedPatient}
//         onChange={e => setSelectedPatient(e.target.value)}
//         style={{ marginLeft: '1rem', padding: '0.4rem', fontSize: '1rem' }}
//       >
//         <option value="">-- Select --</option>
//         {patients.map(p => (
//           <option key={p._id} value={p._id}>{p.fullName}</option>
//         ))}
//       </select>
//       </div>

//       {bills.length > 0 && (
//         // <div style={{ marginTop: '1rem' }}>
//         <div className="bills-section">
//           <h3>All Bills:</h3>
//           <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
//             {bills.map(b => (
//               <li key={b._id} style={{ marginBottom: '0.5rem' }}>
//                 {/* <Button */}

//                 <Button
//                  className="bill-btn"
//                   variant="contained"
//                   color={selectedBill?._id === b._id ? "primary" : "success"}
//                   onClick={() => handleBillClick(b)}
//                   fullWidth
//                   style={{ justifyContent: 'flex-start' }}
//                 >
//                   {/* {new Date(b.bill_date).toLocaleDateString()} ({b.payment_status}) */}

// {new Date(b.bill_date).toLocaleDateString()}
// {" - "}
// {b.ipd_admission_id_ref ? "🏥 IPD" : "🩺 OPD"}
// {" "}
// ({b.payment_status})


//                 </Button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}

//       {/* Bill Details Dialog */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth  fullScreen={isMobile}>
//         {/* <DialogTitle>Bill Details</DialogTitle> */}

//         <DialogTitle
//   sx={{
//     background: "linear-gradient(135deg,#00695c,#0b7a6e)",
//     color: "#fff",
//     fontWeight: 600,
//     textAlign: "center"
//   }}
// >
//   Bill Details
// </DialogTitle>

//     <DialogContent ref={printRef}>
//           {selectedBill && (
//             <>


//             <p
//   style={{
//     backgroundColor:
//       selectedBill.ipd_admission_id_ref ? "#ffe5e5" : "#e5f2ff",

//     color:
//       selectedBill.ipd_admission_id_ref ? "#c62828" : "#1565c0",

//     padding: "8px 14px",
//     borderRadius: "6px",
//     fontWeight: "bold",
//     display: "inline-block",
//     marginBottom: "1rem"
//   }}
// >
//   {selectedBill.ipd_admission_id_ref
//     ? "🏥 IPD Patient"
//     : "🩺 OPD Patient"}
// </p>


// <h4>Charges Summary</h4>

// {isMobile ? (
//   // ---------- MOBILE: CARD VIEW ----------
//   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//     {(selectedBill.items || []).map((item, idx) => {
//       const qty = Number(item?.quantity || 0);
//       const unit = Number(item?.unit_price || 0);
//       const sub = qty * unit;

//       return (
//         <div
//           key={idx}
//           style={{
//             border: '1px solid #e0e0e0',
//             borderRadius: 8,
//             padding: '10px 12px',
//             background: '#fff',
//             boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
//           }}
//         >
//           <div style={{ fontWeight: 600, marginBottom: 6 }}>
//             Item #{idx + 1}
//           </div>

//           <div
//             style={{
//               display: 'grid',
//               gridTemplateColumns: '120px 1fr',
//               rowGap: 6,
//               columnGap: 8,
//               fontSize: '0.95rem',
//             }}
//           >
//             <div style={{ color: '#666' }}>Description</div>
//             <div>{item?.description || '—'}</div>

//             <div style={{ color: '#666' }}>Type</div>
//             <div>{item?.item_type || '—'}</div>

//             <div style={{ color: '#666' }}>Qty</div>
//             <div>{qty}</div>

//             <div style={{ color: '#666' }}>Unit Price</div>
//             <div>₹{unit.toFixed(2)}</div>

//             <div style={{ color: '#666' }}>Subtotal</div>
//             <div style={{ fontWeight: 600 }}>₹{sub.toFixed(2)}</div>
//           </div>
//         </div>
//       );
//     })}

//     {/* Total Card */}
//     <div
//       style={{
//         border: '1px solid #e0e0e0',
//         borderRadius: 8,
//         padding: '10px 12px',
//         background: '#fafafa',
//         marginTop: 6,
//         display: 'flex',
//         justifyContent: 'space-between',
//         fontWeight: 700,
//       }}
//     >
//       <span>Total</span>
//       <span>
//         ₹
//         {(selectedBill.items || [])
//           .reduce((sum, i) => sum + Number(i.quantity || 0) * Number(i.unit_price || 0), 0)
//           .toFixed(2)}
//       </span>
//     </div>
//   </div>
// ) : (
//   // ---------- DESKTOP: TABLE VIEW ----------
//   <div style={{ overflowX: 'auto' }}>
//     <table
//       style={{
//         width: '100%',
//         borderCollapse: 'collapse',
//         marginBottom: '1rem',
//         border: '1px solid #ccc',
//         minWidth: '600px',
//       }}
//     >
//       <thead>
//         <tr style={{ backgroundColor: '#f0f0f0' }}>
//           <th style={{ border: '1px solid #ccc', padding: '8px' }}>#</th>
//           <th style={{ border: '1px solid #ccc', padding: '8px' }}>Description</th>
//           <th style={{ border: '1px solid #ccc', padding: '8px' }}>Type</th>
//           <th style={{ border: '1px solid #ccc', padding: '8px' }}>Qty</th>
//           <th style={{ border: '1px solid #ccc', padding: '8px' }}>Unit Price</th>
//           <th style={{ border: '1px solid #ccc', padding: '8px' }}>Subtotal</th>
//         </tr>
//       </thead>
//       <tbody>
//         {(selectedBill.items || []).map((item, idx) => {
//           const qty = Number(item?.quantity || 0);
//           const unit = Number(item?.unit_price || 0);
//           const sub = qty * unit;

//           return (
//             <tr key={idx}>
//               <td style={{ border: '1px solid #ccc', padding: '8px' }}>{idx + 1}</td>
//               <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                 {item?.description || '—'}
//               </td>
//               <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                 {item?.item_type || '—'}
//               </td>
//               <td style={{ border: '1px solid #ccc', padding: '8px' }}>{qty}</td>
//               <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                 ₹{unit.toFixed(2)}
//               </td>
//               <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                 ₹{sub.toFixed(2)}
//               </td>
//             </tr>
//           );
//         })}
//       </tbody>
//       <tfoot>
//         <tr style={{ fontWeight: 'bold' }}>
//           <td
//             colSpan={5}
//             style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'right' }}
//           >
//             Total:
//           </td>
//           <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//             ₹
//             {(selectedBill.items || [])
//               .reduce((sum, i) => sum + Number(i.quantity || 0) * Number(i.unit_price || 0), 0)
//               .toFixed(2)}
//           </td>
//         </tr>
//       </tfoot>
//     </table>
//   </div>
// )}




//               <h4>Payment History</h4>
//               {payments.length === 0 ? (
//                 <p>No payments for this bill.</p>
//               ) : (
//                 payments.map(p => (
//                   <div key={p._id} style={{ border: '1px solid #ccc', padding: '0.5rem', marginBottom: '0.5rem' }}>
//                     <p><strong>Date:</strong> {new Date(p.payment_date).toLocaleString()}</p>
//                     <p><strong>Amount:</strong> ₹{p.amount_paid}</p>
//                     <p><strong>Method:</strong> {p.payment_method}</p>
//                      <p>
//   <strong>By:</strong>{" "}
//   {p.received_by_user_id_ref 
//     ? `${p.received_by_user_id_ref?.name} (${p.received_by_user_id_ref?.role})` 
//     : "n/a"}
// </p>
//                   </div>
//                 ))
//               )}
//             </>
//           )}
//         </DialogContent>
//         <DialogActions>
//            <Button onClick={handlePrint} variant="contained" color="primary">
//     Print
//   </Button>
//           <Button onClick={() => setOpenDialog(false)} variant="outlined">Close</Button>
//         </DialogActions>
//       </Dialog>

//       {selectedPatient && bills.length === 0 && (
//         <p style={{ marginTop: '1rem', color: '#d32f2f' }}>No bills for this patient.</p>
//       )}

//       {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
//     </div>
//     </div>
//   );
// }

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import "./BillPaymentHistory.css";

export default function BillPaymentHistory() {
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [bills, setBills] = useState([]);
  const [selectedBill, setSelectedBill] = useState(null);
  const [payments, setPayments] = useState([]);

  const [error, setError] = useState("");
  const [loadingPatients, setLoadingPatients] = useState(false);
  const [loadingBills, setLoadingBills] = useState(false);
  const [loadingPayments, setLoadingPayments] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const printRef = useRef(null);
  const billRequestIdRef = useRef(0);
  const isMobile = useMediaQuery("(max-width:600px)");

  // Read the latest token when making each request, rather than keeping
  // a possibly stale token from the first render.
  const getHeaders = () => {
    const token = localStorage.getItem("jwt");
    return {
      Authorization: `Bearer ${token || ""}`,
    };
  };

  // ------------------------------------------------------------
  // Load all patients (same endpoint as both original versions).
  // ------------------------------------------------------------
  useEffect(() => {
    let isActive = true;

    const fetchPatients = async () => {
      if (!BASE_URL) {
        setError("REACT_APP_BASE_URL is not configured.");
        toast.error("REACT_APP_BASE_URL is not configured.");
        return;
      }

      setLoadingPatients(true);
      setError("");

      try {
        const response = await axios.get(
          `${BASE_URL}/api/receptionist/patients`,
          { headers: getHeaders() }
        );

        if (!isActive) return;
        setPatients(response.data?.patients || []);
      } catch (requestError) {
        if (!isActive) return;

        const message =
          requestError.response?.data?.message || "Failed to load patients";
        setError(message);
        toast.error(message);
      } finally {
        if (isActive) setLoadingPatients(false);
      }
    };

    fetchPatients();

    return () => {
      isActive = false;
    };
  }, [BASE_URL]);

  // ------------------------------------------------------------
  // Load bills for the selected patient.
  // ------------------------------------------------------------
  useEffect(() => {
    let isActive = true;

    const fetchBills = async () => {
      if (!selectedPatient) {
        setBills([]);
        setSelectedBill(null);
        setPayments([]);
        setError("");
        setOpenDialog(false);
        return;
      }

      if (!BASE_URL) {
        setError("REACT_APP_BASE_URL is not configured.");
        return;
      }

      setLoadingBills(true);
      setBills([]);
      setSelectedBill(null);
      setPayments([]);
      setError("");
      setOpenDialog(false);

      try {
        const response = await axios.get(
          `${BASE_URL}/api/billing/bills/patient/${selectedPatient}`,
          { headers: getHeaders() }
        );

        if (!isActive) return;
        setBills(response.data?.bills || []);
      } catch (requestError) {
        if (!isActive) return;

        const message =
          requestError.response?.data?.message || "Could not load bills";
        setError(message);
        toast.error(message);
      } finally {
        if (isActive) setLoadingBills(false);
      }
    };

    fetchBills();

    return () => {
      isActive = false;
    };
  }, [selectedPatient, BASE_URL]);

  // ------------------------------------------------------------
  // Open a bill and load its payment history.
  // ------------------------------------------------------------
  const handleBillClick = async (bill) => {
    if (!bill?._id) {
      toast.error("Invalid bill selected.");
      return;
    }

    const requestId = ++billRequestIdRef.current;
    setSelectedBill(bill);
    setPayments([]);
    setError("");
    setOpenDialog(true);
    setLoadingPayments(true);

    try {
      const response = await axios.get(
        `${BASE_URL}/api/billing/payments/${bill._id}`,
        { headers: getHeaders() }
      );

      // Ignore a slower response if the user selected another bill meanwhile.
      if (requestId !== billRequestIdRef.current) return;
      setPayments(response.data?.payments || []);
    } catch (requestError) {
      if (requestId !== billRequestIdRef.current) return;
      const message =
        requestError.response?.data?.message || "Could not load payments";
      setError(message);
      toast.error(message);
    } finally {
      if (requestId === billRequestIdRef.current) {
        setLoadingPayments(false);
      }
    }
  };

  const handlePatientChange = (event) => {
    // Invalidate any payment request belonging to the previous patient.
    billRequestIdRef.current += 1;
    setLoadingPayments(false);
    setSelectedPatient(event.target.value);
  };

  const closeDialog = () => {
    setOpenDialog(false);
  };

  const getBillTotal = (bill) =>
    (bill?.items || []).reduce((sum, item) => {
      const quantity = Number(item?.quantity || 0);
      const unitPrice = Number(item?.unit_price || 0);
      return sum + quantity * unitPrice;
    }, 0);

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toFixed(2)}`;

  const formatDate = (value, includeTime = false) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return includeTime ? date.toLocaleString() : date.toLocaleDateString();
  };

  // ------------------------------------------------------------
  // Print the visible bill details.
  // Clone the rendered DOM instead of writing data with document.write.
  // This keeps the same displayed content and avoids interpreting patient
  // or payment values as HTML.
  // ------------------------------------------------------------
  const handlePrint = () => {
    if (!printRef.current) {
      toast.error("Bill details are not available to print.");
      return;
    }

    const printWindow = window.open("", "_blank", "width=900,height=700");

    if (!printWindow) {
      toast.error("Print window was blocked. Please allow pop-ups and try again.");
      return;
    }

    const printDocument = printWindow.document;
    printDocument.open();
    printDocument.close();

    const title = printDocument.createElement("title");
    title.textContent = "Bill & Payment History";
    printDocument.head.appendChild(title);

    const style = printDocument.createElement("style");
    style.textContent = `
      @page { size: A4; margin: 14mm; }
      * { box-sizing: border-box; }
      body {
        font-family: Arial, sans-serif;
        padding: 16px;
        color: #243b36;
        font-size: 12px;
      }
      h2, h3, h4 { margin-top: 1rem; }
      table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 1rem;
      }
      th, td {
        border: 1px solid #ccc;
        padding: 8px;
        text-align: left;
        overflow-wrap: anywhere;
      }
      th { background-color: #e5f4ee; }
      .bph-num { text-align: right; }
      .bph-type {
        display: inline-block;
        font-weight: bold;
        padding: 6px 12px;
        border: 1px solid #ccc;
        border-radius: 6px;
      }
      .bph-items { display: flex; flex-direction: column; gap: 8px; }
      .bph-item, .bph-payment, .payment-card {
        border: 1px solid #ccc;
        padding: 8px 12px;
        border-radius: 6px;
        margin-bottom: 8px;
        break-inside: avoid;
      }
      .bph-item-title { font-weight: bold; margin-bottom: 6px; }
      .bph-item-grid {
        display: grid;
        grid-template-columns: 120px 1fr;
        gap: 6px 8px;
      }
      .bph-total-card {
        display: flex;
        justify-content: space-between;
        font-weight: bold;
        padding: 8px 12px;
        border: 1px solid #ccc;
        border-radius: 6px;
      }
      .bph-table-wrap { width: 100%; overflow: visible; }
      .bph-table { min-width: 0 !important; }
      .bph-dialog-title, .bph-dialog-actions,
      .MuiDialogTitle-root, .MuiDialogActions-root {
        display: none !important;
      }
      .bph-dialog-content, .MuiDialogContent-root {
        overflow: visible !important;
        padding: 0 !important;
      }
      button { display: none !important; }
    `;
    printDocument.head.appendChild(style);

    const heading = printDocument.createElement("h2");
    heading.textContent = "Patient Bill & Payment History";
    heading.style.textAlign = "center";
    printDocument.body.appendChild(heading);

    const contentClone = printRef.current.cloneNode(true);
    contentClone.removeAttribute("id");
    printDocument.body.appendChild(contentClone);

    printWindow.focus();
    printWindow.onafterprint = () => printWindow.close();
    printWindow.print();
  };

  const hasBills = bills.length > 0;

  return (
    <div className="bph-page bill-history-page">
      <div className="bph-header bill-header">
        <h2>Patient Bill &amp; Payment History</h2>
        <p>
          Select a patient, then open a bill to see its charges and payments.
        </p>
      </div>

      <div className="bph-card bill-history-card">
        <div className="bph-field patient-select-section">
          <label htmlFor="bph-patient">Patient</label>
          <select
            id="bph-patient"
            className="bph-control"
            value={selectedPatient}
            onChange={handlePatientChange}
            disabled={loadingPatients}
          >
            <option value="">-- Select Patient --</option>
            {patients.map((patient) => (
              <option key={patient._id} value={patient._id}>
                {patient.fullName}
              </option>
            ))}
          </select>

          {loadingPatients && (
            <p className="bph-muted" role="status">
              Loading patients...
            </p>
          )}
        </div>
      </div>

      {loadingBills && (
        <p className="bph-message" role="status">
          Loading bills...
        </p>
      )}

      {hasBills && (
        <div className="bph-card bph-bills bills-section">
          <h3 className="bph-section-title">All Bills:</h3>
          <ul className="bph-list">
            {bills.map((bill) => (
              <li key={bill._id}>
                <Button
                  className={`bph-bill-btn bill-btn ${
                    selectedBill?._id === bill._id
                      ? "bph-bill-btn-active"
                      : ""
                  }`}
                  variant="contained"
                  color={
                    selectedBill?._id === bill._id ? "primary" : "success"
                  }
                  onClick={() => handleBillClick(bill)}
                  fullWidth
                  style={{ justifyContent: "flex-start" }}
                >
                  {formatDate(bill.bill_date)}
                  {" - "}
                  {bill.ipd_admission_id_ref ? "🏥 IPD" : "🩺 OPD"}
                  {" "}
                  ({bill.payment_status || "Unknown"})
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {selectedPatient && !loadingBills && bills.length === 0 && (
        <p className="bph-message" style={{ marginTop: "1rem" }}>
          No bills for this patient.
        </p>
      )}

      {error && (
        <p className="bph-message" role="alert">
          {error}
        </p>
      )}

      {/* Bill Details Dialog: retains both original desktop and mobile layouts. */}
      <Dialog
        className="bph-dialog"
        open={openDialog}
        onClose={closeDialog}
        maxWidth="md"
        fullWidth
        fullScreen={isMobile}
      >
        <DialogTitle className="bph-dialog-title">
          Bill Details
        </DialogTitle>

        <DialogContent
          className="bph-dialog-content"
          ref={printRef}
        >
          {selectedBill && (
            <>
              <p
                className={`bph-type ${
                  selectedBill.ipd_admission_id_ref
                    ? "bph-type-ipd"
                    : "bph-type-opd"
                }`}
                style={{
                  backgroundColor: selectedBill.ipd_admission_id_ref
                    ? "#ffe5e5"
                    : "#e5f2ff",
                  color: selectedBill.ipd_admission_id_ref
                    ? "#c62828"
                    : "#1565c0",
                  padding: "8px 14px",
                  borderRadius: "6px",
                  fontWeight: "bold",
                  display: "inline-block",
                  marginBottom: "1rem",
                }}
              >
                {selectedBill.ipd_admission_id_ref
                  ? "🏥 IPD Patient"
                  : "🩺 OPD Patient"}
              </p>

              <h4 className="bph-subtitle">Charges Summary</h4>

              {isMobile ? (
                // MOBILE: CARD VIEW (preserved from both original versions).
                <div className="bph-items">
                  {(selectedBill.items || []).map((item, index) => {
                    const quantity = Number(item?.quantity || 0);
                    const unitPrice = Number(item?.unit_price || 0);
                    const subtotal = quantity * unitPrice;

                    return (
                      <div className="bph-item" key={item?._id || index}>
                        <div className="bph-item-title">
                          Item #{index + 1}
                        </div>

                        <div className="bph-item-grid">
                          <div className="bph-muted">Description</div>
                          <div>{item?.description || "—"}</div>

                          <div className="bph-muted">Type</div>
                          <div>{item?.item_type || "—"}</div>

                          <div className="bph-muted">Qty</div>
                          <div>{quantity}</div>

                          <div className="bph-muted">Unit Price</div>
                          <div>{formatCurrency(unitPrice)}</div>

                          <div className="bph-muted">Subtotal</div>
                          <div className="bph-strong">
                            {formatCurrency(subtotal)}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="bph-total-card">
                    <span>Total</span>
                    <span>{formatCurrency(getBillTotal(selectedBill))}</span>
                  </div>
                </div>
              ) : (
                // DESKTOP: TABLE VIEW (preserved from both original versions).
                <div className="bph-table-wrap">
                  <table className="bph-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Description</th>
                        <th>Type</th>
                        <th className="bph-num">Qty</th>
                        <th className="bph-num">Unit Price</th>
                        <th className="bph-num">Subtotal</th>
                      </tr>
                    </thead>

                    <tbody>
                      {(selectedBill.items || []).map((item, index) => {
                        const quantity = Number(item?.quantity || 0);
                        const unitPrice = Number(item?.unit_price || 0);
                        const subtotal = quantity * unitPrice;

                        return (
                          <tr key={item?._id || index}>
                            <td>{index + 1}</td>
                            <td>{item?.description || "—"}</td>
                            <td>{item?.item_type || "—"}</td>
                            <td className="bph-num">{quantity}</td>
                            <td className="bph-num">
                              {formatCurrency(unitPrice)}
                            </td>
                            <td className="bph-num">
                              {formatCurrency(subtotal)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>

                    <tfoot>
                      <tr>
                        <td colSpan={5} className="bph-num">
                          Total:
                        </td>
                        <td className="bph-num">
                          {formatCurrency(getBillTotal(selectedBill))}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              )}

              <h4 className="bph-subtitle">Payment History</h4>

              {loadingPayments ? (
                <p className="bph-muted" role="status">
                  Loading payment history...
                </p>
              ) : payments.length === 0 ? (
                <p className="bph-muted">
                  No payments for this bill.
                </p>
              ) : (
                payments.map((payment) => (
                  <div
                    key={payment._id}
                    className="bph-payment payment-card"
                  >
                    <p>
                      <strong>Date:</strong>{" "}
                      {formatDate(payment.payment_date, true)}
                    </p>
                    <p>
                      <strong>Amount:</strong>{" "}
                      {formatCurrency(payment.amount_paid)}
                    </p>
                    <p>
                      <strong>Method:</strong>{" "}
                      {payment.payment_method || "—"}
                    </p>
                    <p>
                      <strong>By:</strong>{" "}
                      {payment.received_by_user_id_ref
                        ? `${payment.received_by_user_id_ref?.name || "—"} (${
                            payment.received_by_user_id_ref?.role || "—"
                          })`
                        : "n/a"}
                    </p>
                  </div>
                ))
              )}
            </>
          )}
        </DialogContent>

        <DialogActions className="bph-dialog-actions">
          <Button
            onClick={handlePrint}
            className="bph-btn bph-btn-primary"
            variant="contained"
            color="primary"
          >
            Print
          </Button>

          <Button
            onClick={closeDialog}
            className="bph-btn bph-btn-secondary"
            variant="outlined"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
