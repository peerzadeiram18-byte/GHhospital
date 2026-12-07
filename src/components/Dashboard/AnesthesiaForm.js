// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import "./AnesthesiaForm.css";

// const AnesthesiaForm = () => {
//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   const [patients, setPatients] = useState([]);
//   const [ipdAdmissions, setIpdAdmissions] = useState([]);
//   const [doctors, setDoctors] = useState([]);

//   const [form, setForm] = useState({
//     patientId: '',
//     ipdAdmissionId: '',
//     procedureType: '',
//     anestheticId: '',
//     anesthesiaName: '',
//     anesthesiaType: '',
//     induceTime: '',
//     endTime: '',
//     medicinesUsedText: ''
//   });

//   // Load Data
//   useEffect(() => {
//     const token = localStorage.getItem('jwt');

//     const fetchData = async () => {
//       try {
//         const [patientRes, doctorRes] = await Promise.all([
//           axios.get(`${BASE_URL}/api/receptionist/patients`, {
//             headers: { Authorization: `Bearer ${token}` }
//           }),
//           axios.get(`${BASE_URL}/api/receptionist/doctors`, {
//             headers: { Authorization: `Bearer ${token}` }
//           })
//         ]);

//         setPatients(patientRes.data.patients || []);
//         setDoctors(doctorRes.data.doctors || []);
//       } catch {
//         toast.error('Failed to load data');
//       }
//     };

//     fetchData();
//   }, [BASE_URL]);

//   // Load Admission
//   useEffect(() => {
//     if (!form.patientId) return;

//     const token = localStorage.getItem('jwt');

//     axios
//       .get(`${BASE_URL}/api/ipd/admissions/${form.patientId}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       })
//       .then(res => setIpdAdmissions(res.data.admissions || []))
//       .catch(() => toast.error('Failed to load admissions'));
//   }, [form.patientId, BASE_URL]);

//   const handleChange = e => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   // Submit
//   const handleSubmit = async e => {
//     e.preventDefault();
//     const token = localStorage.getItem('jwt');

//     const payload = {
//       patientId: form.patientId,
//       ipdAdmissionId: form.ipdAdmissionId || null,
//       procedureType: form.procedureType,
//       anestheticId: form.anestheticId,
//       anesthesiaName: form.anesthesiaName,
//       anesthesiaType: form.anesthesiaType,
//       induceTime: form.induceTime || null,
//       endTime: form.endTime || null,
//       medicinesUsedText: form.medicinesUsedText || ''
//     };

//     try {
//       await axios.post(
//         `${BASE_URL}/api/procedures/anesthesia-records`,
//         payload,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       toast.success('Anesthesia record saved successfully!');
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Failed to save');
//     }
//   };

//   // Get Names
//   const patientName =
//     patients.find(p => p._id === form.patientId)?.fullName || '';

//   const doctorName =
//     doctors.find(d => d._id === form.anestheticId)?.userId?.name || '';

//   const admissionName =
//     ipdAdmissions.find(a => a._id === form.ipdAdmissionId)?.wardId?.name || '';

//   // PRINT FILLED DATA
//   const handlePrint = () => {
//     const printWindow = window.open('', '_blank', 'width=900,height=800');

//     printWindow.document.write(`
//       <html>
//       <head>
//         <title>Anesthesia Record</title>

//         <style>
//           @page {
//             size: A4;
//             margin: 15mm;
//           }

//           body{
//             font-family: Arial;
//             padding:20px;
//             color:#000;
//           }

//           h2{
//             text-align:center;
//             margin-bottom:25px;
//           }

//           .row{
//             margin-bottom:14px;
//           }

//           .label{
//             font-weight:bold;
//             margin-bottom:4px;
//           }

//           .box{
//             border:1px solid #000;
//             padding:10px;
//             min-height:18px;
//           }

//           textarea{
//             width:100%;
//             min-height:80px;
//           }
//         </style>
//       </head>

//       <body>

//         <h2>Anesthesia Record (Independent)</h2>

//         <div class="row">
//           <div class="label">Patient</div>
//           <div class="box">${patientName}</div>
//         </div>

//         <div class="row">
//           <div class="label">Admission</div>
//           <div class="box">${admissionName}</div>
//         </div>

//         <div class="row">
//           <div class="label">Procedure Type</div>
//           <div class="box">${form.procedureType}</div>
//         </div>

//         <div class="row">
//           <div class="label">Anesthetist</div>
//           <div class="box">${doctorName}</div>
//         </div>

//         <div class="row">
//           <div class="label">Anesthesia Name</div>
//           <div class="box">${form.anesthesiaName}</div>
//         </div>

//         <div class="row">
//           <div class="label">Anesthesia Type</div>
//           <div class="box">${form.anesthesiaType}</div>
//         </div>

//         <div class="row">
//           <div class="label">Induce Time</div>
//           <div class="box">${form.induceTime}</div>
//         </div>

//         <div class="row">
//           <div class="label">End Time</div>
//           <div class="box">${form.endTime}</div>
//         </div>

//         <div class="row">
//           <div class="label">Medicines Used</div>
//           <div class="box">${form.medicinesUsedText}</div>
//         </div>

//       </body>
//       </html>
//     `);

//     printWindow.document.close();

//     setTimeout(() => {
//       printWindow.focus();
//       printWindow.print();
//       printWindow.close();
//     }, 500);
//   };


//   return (
//   <div className="anesthesia-page">
//     <ToastContainer />

//     <div className="anesthesia-card">
//       <div className="anesthesia-header">
//         <h2>Anesthesia Record</h2>
//         <p>Create and manage anesthesia records for procedures</p>
//       </div>

//       <form onSubmit={handleSubmit} className="anesthesia-form">
//         <div className="anesthesia-grid">

//           <div className="form-group">
//             <label>Patient</label>
//             <select
//               name="patientId"
//               value={form.patientId}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Patient</option>

//               {patients.map((p) => (
//                 <option key={p._id} value={p._id}>
//                   {p.fullName}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {form.patientId && (
//             <div className="form-group">
//               <label>Admission</label>
//               <select
//                 name="ipdAdmissionId"
//                 value={form.ipdAdmissionId}
//                 onChange={handleChange}
//               >
//                 <option value="">Select Admission</option>

//                 {ipdAdmissions.map((a) => (
//                   <option key={a._id} value={a._id}>
//                     {a.wardId?.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}

//           <div className="form-group">
//             <label>Procedure Type</label>
//             <select
//               name="procedureType"
//               value={form.procedureType}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Procedure Type</option>
//               <option value="OT">OT</option>
//               <option value="Labour Room">Labour Room</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Anesthetist</label>
//             <select
//               name="anestheticId"
//               value={form.anestheticId}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Anesthetist</option>

//               {doctors.map((doc) => (
//                 <option key={doc._id} value={doc._id}>
//                   {doc.userId?.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Anesthesia Name</label>
//             <input
//               name="anesthesiaName"
//               value={form.anesthesiaName}
//               onChange={handleChange}
//               placeholder="Enter anesthesia name"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Anesthesia Type</label>
//             <select
//               name="anesthesiaType"
//               value={form.anesthesiaType}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Type</option>
//               <option value="General">General</option>
//               <option value="Local">Local</option>
//               <option value="Epidural">Epidural</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Induce Time</label>

//             <input
//               type="datetime-local"
//               name="induceTime"
//               value={form.induceTime}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group">
//             <label>End Time</label>

//             <input
//               type="datetime-local"
//               name="endTime"
//               value={form.endTime}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group full-width">
//             <label>Medicines Used</label>

//             <textarea
//               name="medicinesUsedText"
//               value={form.medicinesUsedText}
//               onChange={handleChange}
//               placeholder="Enter medicines used during anesthesia..."
//             />
//           </div>
//         </div>

//         <div className="btn-group">
//           <button type="submit" className="save-btn">
//             Save Record
//           </button>

//           <button
//             type="button"
//             onClick={handlePrint}
//             className="print-btn"
//           >
//             Print Record
//           </button>
//         </div>
//       </form>
//     </div>
//   </div>
// );
//   // return (
//   //   <div
//   //     style={{
//   //       maxWidth: 600,
//   //       margin: '2rem auto',
//   //       padding: '2rem',
//   //       background: '#f5f5f5',
//   //       borderRadius: '10px'
//   //     }}
//   //   >
//   //     <h2>Anesthesia Record (Independent)</h2>

//   //     <form
//   //       onSubmit={handleSubmit}
//   //       style={{
//   //         display: 'flex',
//   //         flexDirection: 'column',
//   //         gap: '1rem'
//   //       }}
//   //     >
//   //       <select
//   //         name="patientId"
//   //         value={form.patientId}
//   //         onChange={handleChange}
//   //         required
//   //       >
//   //         <option value="">Select Patient</option>
//   //         {patients.map(p => (
//   //           <option key={p._id} value={p._id}>
//   //             {p.fullName}
//   //           </option>
//   //         ))}
//   //       </select>

//   //       {form.patientId && (
//   //         <select
//   //           name="ipdAdmissionId"
//   //           value={form.ipdAdmissionId}
//   //           onChange={handleChange}
//   //         >
//   //           <option value="">Select Admission</option>
//   //           {ipdAdmissions.map(a => (
//   //             <option key={a._id} value={a._id}>
//   //               {a.wardId?.name}
//   //             </option>
//   //           ))}
//   //         </select>
//   //       )}

//   //       <select
//   //         name="procedureType"
//   //         value={form.procedureType}
//   //         onChange={handleChange}
//   //         required
//   //       >
//   //         <option value="">Select Procedure Type</option>
//   //         <option value="OT">OT</option>
//   //         <option value="Labour Room">Labour Room</option>
//   //       </select>

//   //       <select
//   //         name="anestheticId"
//   //         value={form.anestheticId}
//   //         onChange={handleChange}
//   //         required
//   //       >
//   //         <option value="">Select Anesthetist</option>
//   //         {doctors.map(doc => (
//   //           <option key={doc._id} value={doc._id}>
//   //             {doc.userId?.name}
//   //           </option>
//   //         ))}
//   //       </select>

//   //       <input
//   //         name="anesthesiaName"
//   //         value={form.anesthesiaName}
//   //         onChange={handleChange}
//   //         placeholder="Anesthesia Name"
//   //         required
//   //       />

//   //       <select
//   //         name="anesthesiaType"
//   //         value={form.anesthesiaType}
//   //         onChange={handleChange}
//   //         required
//   //       >
//   //         <option value="">Select Type</option>
//   //         <option value="General">General</option>
//   //         <option value="Local">Local</option>
//   //         <option value="Epidural">Epidural</option>
//   //       </select>

//   //       <input
//   //         type="datetime-local"
//   //         name="induceTime"
//   //         value={form.induceTime}
//   //         onChange={handleChange}
//   //       />

//   //       <input
//   //         type="datetime-local"
//   //         name="endTime"
//   //         value={form.endTime}
//   //         onChange={handleChange}
//   //       />

//   //       <textarea
//   //         name="medicinesUsedText"
//   //         value={form.medicinesUsedText}
//   //         onChange={handleChange}
//   //         placeholder="Medicines used"
//   //       />

//   //       <button
//   //         type="submit"
//   //         style={{
//   //           padding: '10px',
//   //           background: 'green',
//   //           color: '#fff',
//   //           border: 'none'
//   //         }}
//   //       >
//   //         Save Record
//   //       </button>
//   //     </form>

//   //     <button
//   //       onClick={handlePrint}
//   //       style={{
//   //         marginTop: '1rem',
//   //         padding: '10px'
//   //       }}
//   //     >
//   //       Print
//   //     </button>

//   //     <ToastContainer />
//   //   </div>
//   // );
// };

// export default AnesthesiaForm;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AnesthesiaForm.css";

const AnesthesiaForm = () => {
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const [patients, setPatients] = useState([]);
  const [ipdAdmissions, setIpdAdmissions] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [loadingData, setLoadingData] = useState(false);
  const [loadingAdmissions, setLoadingAdmissions] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    patientId: "",
    ipdAdmissionId: "",
    procedureType: "",
    anestheticId: "",
    anesthesiaName: "",
    anesthesiaType: "",
    induceTime: "",
    endTime: "",
    medicinesUsedText: "",
  });

  // Keep the existing JWT authentication and existing API endpoints.
  const getAuthHeaders = () => {
    const token = localStorage.getItem("jwt");
    return {
      Authorization: `Bearer ${token || ""}`,
    };
  };

  // Load patients and doctors.
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      if (!BASE_URL) {
        toast.error("REACT_APP_BASE_URL is not configured in frontend .env");
        return;
      }

      setLoadingData(true);

      try {
        const [patientRes, doctorRes] = await Promise.all([
          axios.get(`${BASE_URL}/api/receptionist/patients`, {
            headers: getAuthHeaders(),
          }),
          axios.get(`${BASE_URL}/api/receptionist/doctors`, {
            headers: getAuthHeaders(),
          }),
        ]);

        if (!isMounted) return;

        setPatients(patientRes.data?.patients || []);
        setDoctors(doctorRes.data?.doctors || []);
      } catch (error) {
        if (isMounted) {
          toast.error(
            error.response?.data?.message || "Failed to load patients and doctors"
          );
        }
      } finally {
        if (isMounted) setLoadingData(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [BASE_URL]);

  // Load IPD admissions whenever the selected patient changes.
  useEffect(() => {
    let isMounted = true;

    const fetchAdmissions = async () => {
      if (!form.patientId) {
        setIpdAdmissions([]);
        return;
      }

      setLoadingAdmissions(true);
      setIpdAdmissions([]);

      try {
        const response = await axios.get(
          `${BASE_URL}/api/ipd/admissions/${form.patientId}`,
          {
            headers: getAuthHeaders(),
          }
        );

        if (isMounted) {
          setIpdAdmissions(response.data?.admissions || []);
        }
      } catch (error) {
        if (isMounted) {
          setIpdAdmissions([]);
          toast.error(
            error.response?.data?.message || "Failed to load IPD admissions"
          );
        }
      } finally {
        if (isMounted) setLoadingAdmissions(false);
      }
    };

    fetchAdmissions();

    return () => {
      isMounted = false;
    };
  }, [form.patientId, BASE_URL]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      // An admission from the previous patient must not remain selected.
      ...(name === "patientId" ? { ipdAdmissionId: "" } : {}),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!BASE_URL) {
      toast.error("REACT_APP_BASE_URL is not configured");
      return;
    }

    if (!localStorage.getItem("jwt")) {
      toast.error("Login session not found. Please log in again.");
      return;
    }

    if (
      form.induceTime &&
      form.endTime &&
      new Date(form.endTime) < new Date(form.induceTime)
    ) {
      toast.error("End Time cannot be earlier than Induce Time");
      return;
    }

    const payload = {
      patientId: form.patientId,
      ipdAdmissionId: form.ipdAdmissionId || null,
      procedureType: form.procedureType,
      anestheticId: form.anestheticId,
      anesthesiaName: form.anesthesiaName.trim(),
      anesthesiaType: form.anesthesiaType,
      induceTime: form.induceTime || null,
      endTime: form.endTime || null,
      medicinesUsedText: form.medicinesUsedText || "",
    };

    setSaving(true);

    try {
      await axios.post(
        `${BASE_URL}/api/procedures/anesthesia-records`,
        payload,
        {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Anesthesia record saved successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to save anesthesia record"
      );
    } finally {
      setSaving(false);
    }
  };

  const patientName =
    patients.find((patient) => patient._id === form.patientId)?.fullName || "";

  const doctorName =
    doctors.find((doctor) => doctor._id === form.anestheticId)?.userId?.name ||
    "";

  const admissionName =
    ipdAdmissions.find((admission) => admission._id === form.ipdAdmissionId)
      ?.wardId?.name || "";

  // Escape user-entered values before inserting them into the print document.
  const escapeHtml = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });

  const formatDateTime = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString();
  };

  // Print the currently filled form in A4 format.
  const handlePrint = () => {
    const printWindow = window.open("", "_blank", "width=900,height=800");

    if (!printWindow) {
      toast.error("Print window was blocked. Please allow pop-ups and try again.");
      return;
    }

    const rows = [
      ["Patient", patientName],
      ["Admission / Ward", admissionName],
      ["Procedure Type", form.procedureType],
      ["Anesthetist", doctorName],
      ["Anesthesia Name", form.anesthesiaName],
      ["Anesthesia Type", form.anesthesiaType],
      ["Induce Time", formatDateTime(form.induceTime)],
      ["End Time", formatDateTime(form.endTime)],
      ["Medicines Used", form.medicinesUsedText],
    ];

    const rowsHtml = rows
      .map(
        ([label, value]) => `
          <div class="row">
            <div class="label">${escapeHtml(label)}</div>
            <div class="box">${escapeHtml(value || "—").replace(/\n/g, "<br>")}</div>
          </div>
        `
      )
      .join("");

    printWindow.document.open();
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>Anesthesia Record</title>
          <style>
            @page { size: A4; margin: 15mm; }
            * { box-sizing: border-box; }
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              color: #000;
              font-size: 14px;
            }
            h2 {
              text-align: center;
              margin: 0 0 25px;
              font-size: 21px;
            }
            .row { margin-bottom: 14px; page-break-inside: avoid; }
            .label { font-weight: bold; margin-bottom: 4px; }
            .box {
              border: 1px solid #000;
              padding: 10px;
              min-height: 38px;
              overflow-wrap: anywhere;
              white-space: normal;
            }
            .footer {
              display: flex;
              justify-content: space-between;
              margin-top: 55px;
            }
            .sign { width: 42%; border-top: 1px solid #000; padding-top: 7px; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          <h2>Anesthesia Record (Independent)</h2>
          ${rowsHtml}
          <div class="footer">
            <div class="sign">Anesthetist Signature</div>
            <div class="sign">Authorized Signature</div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };
  };

  return (
    <div className="af-page anesthesia-page">
      <ToastContainer />

      <div className="af-card anesthesia-card">
        <div className="af-card-head anesthesia-header">
          <h2 className="af-title">Anesthesia Record (Independent)</h2>
          <p className="af-subtitle">
            Record anesthesia details for a patient procedure
          </p>
        </div>

        <form className="af-form anesthesia-form" onSubmit={handleSubmit}>
          <div className="anesthesia-grid">
            <div className="af-field form-group">
              <label className="af-label">Patient</label>
              <select
                className="af-control"
                name="patientId"
                value={form.patientId}
                onChange={handleChange}
                required
              >
                <option value="">Select Patient</option>
                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>
                    {patient.fullName}
                  </option>
                ))}
              </select>
              {loadingData && <small>Loading patients and doctors...</small>}
            </div>

            {form.patientId && (
              <div className="af-field form-group">
                <label className="af-label">Admission</label>
                <select
                  className="af-control"
                  name="ipdAdmissionId"
                  value={form.ipdAdmissionId}
                  onChange={handleChange}
                  disabled={loadingAdmissions}
                >
                  <option value="">Select Admission</option>
                  {ipdAdmissions.map((admission) => (
                    <option key={admission._id} value={admission._id}>
                      {admission.wardId?.name || "Admission"}
                    </option>
                  ))}
                </select>
                {loadingAdmissions && <small>Loading admissions...</small>}
              </div>
            )}

            <div className="af-field form-group">
              <label className="af-label">Procedure Type</label>
              <select
                className="af-control"
                name="procedureType"
                value={form.procedureType}
                onChange={handleChange}
                required
              >
                <option value="">Select Procedure Type</option>
                <option value="OT">OT</option>
                <option value="Labour Room">Labour Room</option>
              </select>
            </div>

            <div className="af-field form-group">
              <label className="af-label">Anesthetist</label>
              <select
                className="af-control"
                name="anestheticId"
                value={form.anestheticId}
                onChange={handleChange}
                required
              >
                <option value="">Select Anesthetist</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>
                    {doctor.userId?.name || "Doctor"}
                  </option>
                ))}
              </select>
            </div>

            <div className="af-field form-group">
              <label className="af-label">Anesthesia Name</label>
              <input
                className="af-control"
                name="anesthesiaName"
                value={form.anesthesiaName}
                onChange={handleChange}
                placeholder="Enter anesthesia name"
                required
              />
            </div>

            <div className="af-field form-group">
              <label className="af-label">Anesthesia Type</label>
              <select
                className="af-control"
                name="anesthesiaType"
                value={form.anesthesiaType}
                onChange={handleChange}
                required
              >
                <option value="">Select Type</option>
                <option value="General">General</option>
                <option value="Local">Local</option>
                <option value="Epidural">Epidural</option>
              </select>
            </div>

            <div className="af-field form-group">
              <label className="af-label">Induce Time</label>
              <input
                className="af-control"
                type="datetime-local"
                name="induceTime"
                value={form.induceTime}
                onChange={handleChange}
              />
            </div>

            <div className="af-field form-group">
              <label className="af-label">End Time</label>
              <input
                className="af-control"
                type="datetime-local"
                name="endTime"
                value={form.endTime}
                onChange={handleChange}
              />
            </div>

            <div className="af-field af-field-full form-group full-width">
              <label className="af-label">Medicines Used</label>
              <textarea
                className="af-control af-textarea"
                name="medicinesUsedText"
                value={form.medicinesUsedText}
                onChange={handleChange}
                placeholder="Enter medicines used during anesthesia..."
                rows={4}
              />
            </div>
          </div>

          <div className="af-actions btn-group">
            <button
              type="submit"
              className="af-btn af-btn-primary save-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Record"}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="af-btn af-btn-outline print-btn"
            >
              Print Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AnesthesiaForm;
