

// // export default ViewBill;
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
//  import { toast } from 'react-toastify';
// import "./ViewBill.css";


// function ViewBill() {
//   const [patientId, setPatientId] = useState('');
//   const [billId, setBillId] = useState('');
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState('');
//   const [patients, setPatients] = useState([]);

//     const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const token = localStorage.getItem('jwt');
//   const headers = { Authorization: `Bearer ${token}` };


//   useEffect(() => {

//   const fetchPatients = async () => {

//     try {

//       const res = await axios.get(
//         `${BASE_URL}/api/receptionist/patients`,
//         { headers }
//       );

//       setPatients(res.data.patients || []);

//     } catch (error) {

//       console.error(error);
//       toast.error("Failed to load patients");

//     }
//   };

//   fetchPatients();

// }, []);
//   //  useEffect(() => {
//   //    const token = localStorage.getItem('jwt');
 
//   //    const fetchAdmittedPatients = async () => {
//   //      try {
//   //        const patientRes = await axios.get(`${BASE_URL}/api/receptionist/patients`, {
//   //          headers: { Authorization: `Bearer ${token}` }
//   //        });
 
//   //        const allPatients = patientRes.data.patients;
//   //        const admittedPatients = [];
 
//   //        for (const patient of allPatients) {
//   //          const res = await axios.get(`${BASE_URL}/api/ipd/admissions/${patient._id}`, {
//   //            headers: { Authorization: `Bearer ${token}` }
//   //          });
 
//   //          const admissions = res.data.admissions || [];
//   //          if (admissions.some(adm => adm.status === 'Admitted')) {
//   //            admittedPatients.push(patient);
//   //          }
//   //        }
 
//   //        setPatients(admittedPatients);
//   //      } catch (error) {
//   //        toast.error('Failed to load admitted patients');
//   //      }
//   //    };
 
//   //    fetchAdmittedPatients();
//   //  }, []);
 
 
 

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setResult(null);

//     try {
//       let res;
//       if (billId) {
//         res = await axios.get(`${BASE_URL}/api/billing/bills/${billId}`, { headers });
//         setResult({ type: 'single', data: res.data.bill });
//       } else if (patientId) {
//         res = await axios.get(`${BASE_URL}/api/billing/bills/patient/${patientId}`, { headers });
//         setResult({ type: 'list', data: res.data.bills });
//       } else {
//         setError('Enter either a Bill ID or Patient ID');
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || 'Error fetching data');
//     }
//   };


// return (
//   <div className="viewbill-page">
//     <div className="viewbill-card">

//       <div className="viewbill-header">
//         <h2>Patient Billing Lookup</h2>
//         <p>Search and view all generated patient bills</p>
//       </div>

//       <form onSubmit={handleSubmit} className="lookup-form">

//         <div className="form-group">
//           <label>Patient</label>

//           <select
//             value={patientId}
//             onChange={(e) => setPatientId(e.target.value)}
//           >
//             <option value="">Select Patient</option>

//             {patients.map((p) => (
//               <option
//                 key={p._id}
//                 value={p._id}
//               >
//                 {p.fullName}
//               </option>
//             ))}
//           </select>
//         </div>

//         <button
//           type="submit"
//           className="fetch-btn"
//         >
//           Fetch Bills
//         </button>

//       </form>

//       {error && (
//         <div className="error-box">
//           {error}
//         </div>
//       )}

//       {result && result.type === "single" && (
//         <div className="bill-card-item">

//           <h3 className="section-title">
//             Bill Details
//           </h3>

//           <pre
//             style={{
//               background: "#f8fafc",
//               padding: "20px",
//               borderRadius: "12px",
//               overflowX: "auto",
//               border: "1px solid #e5e7eb"
//             }}
//           >
//             {JSON.stringify(
//               result.data,
//               null,
//               2
//             )}
//           </pre>

//         </div>
//       )}

//       {result && result.type === "list" && (
//         <>
//           <h3 className="section-title">
//             All Bills for Patient
//           </h3>

//           {result.data.length === 0 ? (
//             <div className="no-data">
//               No bills found for this patient.
//             </div>
//           ) : (
//             result.data.map((b) => (
//               <div
//                 key={b._id}
//                 className="bill-card-item"
//               >

//                 <div className="bill-info-grid">

//                   <div className="info-box">
//                     <strong>Bill ID</strong>
//                     <span className="bill-id">
//                       {b.billId}
//                     </span>
//                   </div>

//                   <div className="info-box">
//                     <strong>Date</strong>
//                     <span>
//                       {new Date(
//                         b.bill_date
//                       ).toLocaleString()}
//                     </span>
//                   </div>

//                   <div className="info-box">
//                     <strong>Total Amount</strong>
//                     <span>
//                       ₹{b.total_amount}
//                     </span>
//                   </div>

//                   <div className="info-box">
//                     <strong>Status</strong>
//                     <span>
//                       {b.payment_status}
//                     </span>
//                   </div>

//                   <div className="info-box">
//                     <strong>Patient Type</strong>

//                     <span
//                       className={
//                         b.ipd_admission_id_ref
//                           ? "patient-type-ipd"
//                           : "patient-type-opd"
//                       }
//                     >
//                       {b.ipd_admission_id_ref
//                         ? "IPD"
//                         : "OPD"}
//                     </span>
//                   </div>

//                 </div>

//                 <h4 className="section-title">
//                   Charges Summary
//                 </h4>

//                 <div className="table-wrapper">

//                   <table className="bill-table">

//                     <thead>
//                       <tr>
//                         <th>#</th>
//                         <th>Description</th>
//                         <th>Type</th>
//                         <th>Qty</th>
//                         <th>Unit Price</th>
//                         <th>Subtotal</th>
//                       </tr>
//                     </thead>

//                     <tbody>
//                       {b.items?.map(
//                         (item, idx) => (
//                           <tr key={idx}>
//                             <td>{idx + 1}</td>

//                             <td>
//                               {item.description ||
//                                 "—"}
//                             </td>

//                             <td>
//                               {item.item_type ||
//                                 "—"}
//                             </td>

//                             <td>
//                               {item.quantity}
//                             </td>

//                             <td>
//                               ₹
//                               {item.unit_price}
//                             </td>

//                             <td>
//                               ₹
//                               {(
//                                 item.quantity *
//                                 item.unit_price
//                               ).toFixed(2)}
//                             </td>
//                           </tr>
//                         )
//                       )}
//                     </tbody>

//                     <tfoot>
//                       <tr>
//                         <td
//                           colSpan="5"
//                           style={{
//                             textAlign:
//                               "right",
//                             fontWeight:
//                               "bold",
//                           }}
//                         >
//                           Grand Total
//                         </td>

//                         <td
//                           style={{
//                             fontWeight:
//                               "bold",
//                           }}
//                         >
//                           ₹
//                           {b.items
//                             ?.reduce(
//                               (
//                                 sum,
//                                 i
//                               ) =>
//                                 sum +
//                                 i.quantity *
//                                   i.unit_price,
//                               0
//                             )
//                             .toFixed(2)}
//                         </td>
//                       </tr>
//                     </tfoot>

//                   </table>

//                 </div>

//               </div>
//             ))
//           )}
//         </>
//       )}

//     </div>
//   </div>
// );

// //   return (
// //     <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
// //       <h2 style={{ marginBottom: '1rem' }}>Lookup Bill or Bills by Patient</h2>

// //       <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
// //        {/* <input
// //   type="text"
// //   value={billId}
// //   onChange={(e) =>
// //     setBillId(
// //       e.target.value.toUpperCase()
// //     )
// //   }
// //   placeholder="Enter Bill ID"
// //   style={{
// //     padding: '0.4rem',
// //     marginLeft: '1rem',
// //     width: '200px'
// //   }}
// // /> */}

// //         <div style={{ marginBottom: '0.8rem' }}>
// //           <label><strong>Patient:</strong></label>
// //           <select
// //             value={patientId}
// //             onChange={(e) => setPatientId(e.target.value)}
// //             style={{ padding: '0.4rem', marginLeft: '1rem', width: '220px' }}
// //           >
// //             <option value="">Select Patient</option>
// //             {patients.map(p => (
// //               <option key={p._id} value={p._id}>{p.fullName}</option>
// //             ))}
// //           </select>
// //         </div>

// //         <button type="submit" style={{
// //           padding: '0.5rem 1rem',
// //           backgroundColor: '#1976d2',
// //           color: 'white',
// //           border: 'none',
// //           cursor: 'pointer'
// //         }}>
// //           Fetch
// //         </button>
// //       </form>

// //       {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}

// //       {result && result.type === 'single' && (
// //         <div style={{ marginTop: '2rem' }}>
// //           <h3>Bill Details (Raw):</h3>
// //           <pre style={{ backgroundColor: '#f5f5f5', padding: '1rem' }}>
// //             {JSON.stringify(result.data, null, 2)}
// //           </pre>
// //         </div>
// //       )}

// //       {result && result.type === 'list' && (
// //         <div>
// //           <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>All Bills for Patient:</h3>
// //           {result.data.length === 0 ? (
// //             <p>No bills found for this patient.</p>
// //           ) : result.data.map(b => (
// //             <div
// //               key={b._id}
// //               style={{
// //                 border: '1px solid #ccc',
// //                 borderRadius: '6px',
// //                 padding: '1rem',
// //                 marginBottom: '1.5rem',
// //                 backgroundColor: '#fafafa'
// //               }}
// //             >
// //               <p>
// //   <strong>Bill ID:</strong>{" "}
// //   <span
// //     style={{
// //       color: "#1976d2",
// //       fontWeight: "bold"
// //     }}
// //   >
// //     {b.billId}
// //   </span>
// // </p>
// //               <p><strong>Date:</strong> {new Date(b.bill_date).toLocaleString()}</p>
// //               <p><strong>Total:</strong> ₹{b.total_amount}</p>
// //               <p><strong>Status:</strong> {b.payment_status}</p>


// // <p>
// //   <strong>Patient Type:</strong>{" "}
// //   <span
// //     style={{
// //       color: b.ipd_admission_id_ref ? "red" : "green",
// //       fontWeight: "bold"
// //     }}
// //   >
// //     {b.ipd_admission_id_ref ? "IPD" : "OPD"}
// //   </span>
// // </p>
// //               {/* <p>
// //   <strong>Patient Type:</strong>{" "}
// //   <span
// //     style={{
// //       color: b.visitType === "IPD" ? "red" : "green",
// //       fontWeight: "bold"
// //     }}
// //   >
// //     {b.visitType || "OPD"}
// //   </span>
// // </p> */}

// //               <h4 style={{ marginTop: '1rem' }}>Charges Summary</h4>
// //            <div style={{ overflowX: "auto" }}>
// //              <table style={{
// //     width: "100%",
// //     borderCollapse: "collapse",
// //     fontSize: "0.9rem",
// //     minWidth: "600px" // ensures columns don't shrink too much
// //   }}>
// //                 <thead style={{ backgroundColor: '#f0f0f0' }}>
// //                   <tr>
// //                     <th style={th}>#</th>
// //                     <th style={th}>Description</th>
// //                     <th style={th}>Type</th>
// //                     <th style={th}>Qty</th>
// //                     <th style={th}>Unit Price</th>
// //                     <th style={th}>Subtotal</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {b.items?.map((item, idx) => (
// //                     <tr key={idx}>
// //                       <td style={td}>{idx + 1}</td>
// //                       <td style={td}>{item.description || '—'}</td>
// //                       <td style={td}>{item.item_type || '—'}</td>
// //                       <td style={td}>{item.quantity}</td>
// //                       <td style={td}>₹{item.unit_price}</td>
// //                       <td style={td}>₹{(item.quantity * item.unit_price).toFixed(2)}</td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //                 <tfoot>
// //                   <tr>
// //                     <td colSpan="5" style={{ ...td, textAlign: 'right', fontWeight: 'bold' }}>Total:</td>
// //                     <td style={{ ...td, fontWeight: 'bold' }}>
// //                       ₹{b.items?.reduce((sum, i) => sum + i.quantity * i.unit_price, 0).toFixed(2)}
// //                     </td>
// //                   </tr>
// //                 </tfoot>
// //               </table>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// }

// // Shared inline styles
// // const th = {
// //   border: '1px solid #ccc',
// //   padding: '8px',
// //   textAlign: 'left'
// // };

// // const td = {
// //   border: '1px solid #ccc',
// //   padding: '8px'
// // };

// export default ViewBill;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './ViewBill.css';

// Picks a badge colour for the payment status (display only)
const statusClass = (status) => {
  const value = String(status || '').trim().toLowerCase();
  if (value === 'paid') return 'vb-badge-success';
  if (value === 'unpaid') return 'vb-badge-danger';
  if (value.includes('pending') || value.includes('partial')) return 'vb-badge-warning';
  return 'vb-badge-neutral';
};

function ViewBill() {
  const [patientId, setPatientId] = useState('');
  const [billId, setBillId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [patients, setPatients] = useState([]);

  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = localStorage.getItem('jwt');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}/api/receptionist/patients`,
          { headers }
        );

        setPatients(res.data.patients || []);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load patients");
      }
    };

    fetchPatients();
  }, []);

  //  useEffect(() => {
  //    const token = localStorage.getItem('jwt');
  //
  //    const fetchAdmittedPatients = async () => {
  //      try {
  //        const patientRes = await axios.get(`${BASE_URL}/api/receptionist/patients`, {
  //          headers: { Authorization: `Bearer ${token}` }
  //        });
  //
  //        const allPatients = patientRes.data.patients;
  //        const admittedPatients = [];
  //
  //        for (const patient of allPatients) {
  //          const res = await axios.get(`${BASE_URL}/api/ipd/admissions/${patient._id}`, {
  //            headers: { Authorization: `Bearer ${token}` }
  //          });
  //
  //          const admissions = res.data.admissions || [];
  //          if (admissions.some(adm => adm.status === 'Admitted')) {
  //            admittedPatients.push(patient);
  //          }
  //        }
  //
  //        setPatients(admittedPatients);
  //      } catch (error) {
  //        toast.error('Failed to load admitted patients');
  //      }
  //    };
  //
  //    fetchAdmittedPatients();
  //  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    try {
      let res;
      if (billId) {
        res = await axios.get(`${BASE_URL}/api/billing/bills/${billId}`, { headers });
        setResult({ type: 'single', data: res.data.bill });
      } else if (patientId) {
        res = await axios.get(`${BASE_URL}/api/billing/bills/patient/${patientId}`, { headers });
        setResult({ type: 'list', data: res.data.bills });
      } else {
        setError('Enter either a Bill ID or Patient ID');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching data');
    }
  };

  return (
    <div className="vb-page">
      <div className="vb-header">
        <h2>Lookup Bill or Bills by Patient</h2>
        <p>Select a patient to view their billing records.</p>
      </div>

      <form onSubmit={handleSubmit} className="vb-card vb-form">
        {/* <input
          type="text"
          className="vb-control"
          value={billId}
          onChange={(e) => setBillId(e.target.value.toUpperCase())}
          placeholder="Enter Bill ID"
        /> */}

        <div className="vb-field">
          <label htmlFor="vb-patient">Patient</label>
          <select
            id="vb-patient"
            className="vb-control"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
          >
            <option value="">Select Patient</option>
            {patients.map(p => (
              <option key={p._id} value={p._id}>{p.fullName}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="vb-button">
          Fetch
        </button>
      </form>

      {error && <p className="vb-error" role="alert">{error}</p>}

      {result && result.type === 'single' && (
        <div className="vb-card vb-results">
          <h3 className="vb-section-title">Bill Details (Raw):</h3>
          <pre className="vb-raw">
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </div>
      )}

      {result && result.type === 'list' && (
        <div className="vb-results">
          <h3 className="vb-section-title">All Bills for Patient:</h3>

          {result.data.length === 0 ? (
            <p className="vb-card vb-empty">No bills found for this patient.</p>
          ) : result.data.map(b => (
            <article key={b._id} className="vb-card vb-bill">
              <div className="vb-summary">
                <p>
                  <strong>Bill ID:</strong>
                  <span className="vb-bill-id">{b.billId}</span>
                </p>
                <p>
                  <strong>Date:</strong>
                  <span>{new Date(b.bill_date).toLocaleString()}</span>
                </p>
                <p>
                  <strong>Total:</strong>
                  <span className="vb-amount">₹{b.total_amount}</span>
                </p>
                <p>
                  <strong>Status:</strong>
                  <span className={`vb-badge ${statusClass(b.payment_status)}`}>
                    {b.payment_status}
                  </span>
                </p>
                <p>
                  <strong>Patient Type:</strong>
                  <span className={`vb-badge ${b.ipd_admission_id_ref ? 'vb-badge-danger' : 'vb-badge-success'}`}>
                    {b.ipd_admission_id_ref ? "IPD" : "OPD"}
                  </span>
                </p>
              </div>

              <h4 className="vb-table-title">Charges Summary</h4>
              <div className="vb-table-wrap">
                <table className="vb-table">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Description</th>
                      <th scope="col">Type</th>
                      <th scope="col" className="vb-num">Qty</th>
                      <th scope="col" className="vb-num">Unit Price</th>
                      <th scope="col" className="vb-num">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {b.items?.map((item, idx) => (
                      <tr key={idx}>
                        <td data-label="#">{idx + 1}</td>
                        <td data-label="Description">{item.description || '—'}</td>
                        <td data-label="Type">{item.item_type || '—'}</td>
                        <td data-label="Qty" className="vb-num">{item.quantity}</td>
                        <td data-label="Unit Price" className="vb-num">₹{item.unit_price}</td>
                        <td data-label="Subtotal" className="vb-num">₹{(item.quantity * item.unit_price).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="5" className="vb-num">Total:</td>
                      <td className="vb-num">
                        ₹{b.items?.reduce((sum, i) => sum + i.quantity * i.unit_price, 0).toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );

//   return (
//     <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
//       <h2 style={{ marginBottom: '1rem' }}>Lookup Bill or Bills by Patient</h2>

//       <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
//        {/* <input
//   type="text"
//   value={billId}
//   onChange={(e) =>
//     setBillId(
//       e.target.value.toUpperCase()
//     )
//   }
//   placeholder="Enter Bill ID"
//   style={{
//     padding: '0.4rem',
//     marginLeft: '1rem',
//     width: '200px'
//   }}
// /> */}

//         <div style={{ marginBottom: '0.8rem' }}>
//           <label><strong>Patient:</strong></label>
//           <select
//             value={patientId}
//             onChange={(e) => setPatientId(e.target.value)}
//             style={{ padding: '0.4rem', marginLeft: '1rem', width: '220px' }}
//           >
//             <option value="">Select Patient</option>
//             {patients.map(p => (
//               <option key={p._id} value={p._id}>{p.fullName}</option>
//             ))}
//           </select>
//         </div>

//         <button type="submit" style={{
//           padding: '0.5rem 1rem',
//           backgroundColor: '#1976d2',
//           color: 'white',
//           border: 'none',
//           cursor: 'pointer'
//         }}>
//           Fetch
//         </button>
//       </form>

//       {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}

//       {result && result.type === 'single' && (
//         <div style={{ marginTop: '2rem' }}>
//           <h3>Bill Details (Raw):</h3>
//           <pre style={{ backgroundColor: '#f5f5f5', padding: '1rem' }}>
//             {JSON.stringify(result.data, null, 2)}
//           </pre>
//         </div>
//       )}

//       {result && result.type === 'list' && (
//         <div>
//           <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>All Bills for Patient:</h3>
//           {result.data.length === 0 ? (
//             <p>No bills found for this patient.</p>
//           ) : result.data.map(b => (
//             <div
//               key={b._id}
//               style={{
//                 border: '1px solid #ccc',
//                 borderRadius: '6px',
//                 padding: '1rem',
//                 marginBottom: '1.5rem',
//                 backgroundColor: '#fafafa'
//               }}
//             >
//               <p>
//   <strong>Bill ID:</strong>{" "}
//   <span
//     style={{
//       color: "#1976d2",
//       fontWeight: "bold"
//     }}
//   >
//     {b.billId}
//   </span>
// </p>
//               <p><strong>Date:</strong> {new Date(b.bill_date).toLocaleString()}</p>
//               <p><strong>Total:</strong> ₹{b.total_amount}</p>
//               <p><strong>Status:</strong> {b.payment_status}</p>


// <p>
//   <strong>Patient Type:</strong>{" "}
//   <span
//     style={{
//       color: b.ipd_admission_id_ref ? "red" : "green",
//       fontWeight: "bold"
//     }}
//   >
//     {b.ipd_admission_id_ref ? "IPD" : "OPD"}
//   </span>
// </p>
//               {/* <p>
//   <strong>Patient Type:</strong>{" "}
//   <span
//     style={{
//       color: b.visitType === "IPD" ? "red" : "green",
//       fontWeight: "bold"
//     }}
//   >
//     {b.visitType || "OPD"}
//   </span>
// </p> */}

//               <h4 style={{ marginTop: '1rem' }}>Charges Summary</h4>
//            <div style={{ overflowX: "auto" }}>
//              <table style={{
//     width: "100%",
//     borderCollapse: "collapse",
//     fontSize: "0.9rem",
//     minWidth: "600px" // ensures columns don't shrink too much
//   }}>
//                 <thead style={{ backgroundColor: '#f0f0f0' }}>
//                   <tr>
//                     <th style={th}>#</th>
//                     <th style={th}>Description</th>
//                     <th style={th}>Type</th>
//                     <th style={th}>Qty</th>
//                     <th style={th}>Unit Price</th>
//                     <th style={th}>Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {b.items?.map((item, idx) => (
//                     <tr key={idx}>
//                       <td style={td}>{idx + 1}</td>
//                       <td style={td}>{item.description || '—'}</td>
//                       <td style={td}>{item.item_type || '—'}</td>
//                       <td style={td}>{item.quantity}</td>
//                       <td style={td}>₹{item.unit_price}</td>
//                       <td style={td}>₹{(item.quantity * item.unit_price).toFixed(2)}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot>
//                   <tr>
//                     <td colSpan="5" style={{ ...td, textAlign: 'right', fontWeight: 'bold' }}>Total:</td>
//                     <td style={{ ...td, fontWeight: 'bold' }}>
//                       ₹{b.items?.reduce((sum, i) => sum + i.quantity * i.unit_price, 0).toFixed(2)}
//                     </td>
//                   </tr>
//                 </tfoot>
//               </table>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
}

// Shared inline styles
// const th = {
//   border: '1px solid #ccc',
//   padding: '8px',
//   textAlign: 'left'
// };

// const td = {
//   border: '1px solid #ccc',
//   padding: '8px'
// };

export default ViewBill;