
// // // export default IPDAdmissionForm;

// // import React, { useState, useEffect, useRef } from "react";
// // import axios from "axios";
// // import { useNavigate, useLocation } from "react-router-dom";
// // import { toast, ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import { useAdmissionAdvice } from "../../context/AdmissionAdviceContext";
// // import socket from "../../context/socket";

// // import "./IPDAdmissionForm.css";


// // const IPDAdmissionForm = () => {
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const token = localStorage.getItem("jwt");
// //   const { adviceData } = useAdmissionAdvice();
// //   const BASE_URL = process.env.REACT_APP_BASE_URL;

// //   const patient = location.state?.patient || null;
// //   const visit = location.state?.visit || null;

// //   const [patientId, setPatientId] = useState(
// //     adviceData?.patientDbId || patient?._id || ""
// //   );
// //   const [visitId, setVisitId] = useState(
// //     adviceData?.visitId || visit?._id || ""
// //   );
// //   const [admittingDoctorId, setAdmittingDoctorId] = useState(
// //     adviceData?.admittingDoctorId || visit?.assignedDoctorId || ""
// //   );

// //   const [patientName, setPatientName] = useState(
// //     adviceData?.patientName || patient?.name || visit?.patientName || ""
// //   );
// //   const [doctorName, setDoctorName] = useState(
// //     adviceData?.doctorName || visit?.doctorName || ""
// //   );

// //   const [wards, setWards] = useState([]);
// //   const [roomCategories, setRoomCategories] = useState([]);

// //   const [wardId, setWardId] = useState("");
// //   const [bedNumber, setBedNumber] = useState("");
// //   const [roomCategoryId, setRoomCategoryId] = useState("");
// //   const [expectedDischargeDate, setExpectedDischargeDate] = useState("");

// //   const [submitted, setSubmitted] = useState(false);
// //   const printRef = useRef();

// //   // 🔄 FETCH DATA + SOCKET (KEEPING YOUR SOCKET)
// //   useEffect(() => {
// //     fetchWards();
// //     fetchRoomCategories();

// //     // socket.on("newIPDAdmissionAdvice", (data) => {
// //     //   console.log("🔥 FORM SOCKET RECEIVED:", data);

// //     //   toast.info(`Doctor advised admission for Patient`);

// //     //   setPatientId(data.patientDbId || "");
// //     //   setVisitId(data.visitId || "");
// //     //   setAdmittingDoctorId(data.admittingDoctorId || "");
// //     //   setPatientName(data.patientName || "");
// //     //   setDoctorName(data.doctorName || "");
// //     // });

// //     // return () => socket.off("newIPDAdmissionAdvice");
// //   }, []);

// //   // ✅ CONTEXT SYNC (MOST IMPORTANT)
// //   useEffect(() => {
// //     if (adviceData) {
// //       console.log("✅ Context data applied:", adviceData);

// //       setPatientId(adviceData.patientDbId || "");
// //       setVisitId(adviceData.visitId || "");
// //       setAdmittingDoctorId(adviceData.admittingDoctorId || "");
// //       setPatientName(adviceData.patientName || "");
// //       setDoctorName(adviceData.doctorName || "");
// //     }
// //   }, [adviceData]);

// //   const fetchWards = async () => {
// //     try {
// //       const res = await axios.get(`${BASE_URL}/api/receptionist/wards`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setWards(res.data.wards || []);
// //     } catch {
// //       toast.error("Failed to load wards");
// //     }
// //   };

// //   const fetchRoomCategories = async () => {
// //     try {
// //       const res = await axios.get(
// //         `${BASE_URL}/api/receptionist/room-categories`,
// //         { headers: { Authorization: `Bearer ${token}` } }
// //       );
// //       setRoomCategories(res.data.roomCategories || []);
// //     } catch {
// //       toast.error("Failed to load room categories");
// //     }
// //   };

// //   // ✔ SUBMIT
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (
// //       !patientId ||
// //       !visitId ||
// //       !wardId ||
// //       !bedNumber ||
// //       !roomCategoryId ||
// //       !admittingDoctorId
// //     ) {
// //       return toast.error("All required fields must be filled.");
// //     }

// //     const payload = {
// //       patientId,
// //       visitId,
// //       wardId,
// //       bedNumber,
// //       roomCategoryId,
// //       admittingDoctorId,
// //       expectedDischargeDate,
// //     };

// //     try {
// //       await axios.post(`${BASE_URL}/api/ipd/admissions`, payload, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });

// //       toast.success("IPD Admission successful!");
// //       setSubmitted(true);
// //       fetchWards();

// //       navigate(`/receptionist-dashboard/IPDAdmissionList/${patientId}`, {
// //         state: { patientName },
// //       });
// //     } catch (err) {
// //       toast.error(err.response?.data?.message || "Admission failed");
// //     }
// //   };

// //   const selectedWard = wards.find((w) => w._id === wardId);

// // return (
// //   <div className="ipd-page">
// //     <ToastContainer />

// //     <div className="ipd-card">
// //       <div className="ipd-header">
// //         <h2>IPD Admission Form</h2>
// //         <p>Admit patient to inpatient department</p>
// //       </div>

// //       {!submitted ? (
// //         <form onSubmit={handleSubmit} className="ipd-form">
// //           <div className="form-grid">
// //             <div className="form-group">
// //               <label>Patient Name</label>
// //               <input readOnly value={patientName} />
// //             </div>

// //             <div className="form-group">
// //               <label>Doctor Name</label>
// //               <input readOnly value={doctorName} />
// //             </div>

// //             <div className="form-group">
// //               <label>Select Ward</label>
// //               <select
// //                 value={wardId}
// //                 onChange={(e) => {
// //                   setWardId(e.target.value);
// //                   setBedNumber("");
// //                 }}
// //               >
// //                 <option value="">Choose Ward</option>
// //                 {wards.map((w) => (
// //                   <option key={w._id} value={w._id}>
// //                     {w.name}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             <div className="form-group">
// //               <label>Select Bed</label>
// //               <select
// //                 value={bedNumber}
// //                 onChange={(e) => setBedNumber(e.target.value)}
// //                 disabled={!wardId}
// //               >
// //                 <option value="">Choose Bed</option>

// //                 {selectedWard?.beds?.map((b) => (
// //                   <option
// //                     key={b.bedNumber}
// //                     value={b.bedNumber}
// //                     disabled={b.status !== "available"}
// //                   >
// //                     Bed {b.bedNumber} — {b.status}
// //                   </option>
// //                 ))}

// //                 {!selectedWard?.beds?.length && (
// //                   <option disabled>No beds found</option>
// //                 )}
// //               </select>
// //             </div>

// //             <div className="form-group">
// //               <label>Room Category</label>
// //               <select
// //                 value={roomCategoryId}
// //                 onChange={(e) => setRoomCategoryId(e.target.value)}
// //               >
// //                 <option value="">Choose Category</option>

// //                 {roomCategories.map((c) => (
// //                   <option key={c._id} value={c._id}>
// //                     {c.name}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             <div className="form-group">
// //               <label>Expected Discharge Date</label>
// //               <input
// //                 type="date"
// //                 value={expectedDischargeDate}
// //                 onChange={(e) =>
// //                   setExpectedDischargeDate(e.target.value)
// //                 }
// //               />
// //             </div>
// //           </div>

// //           <button type="submit" className="admit-btn">
// //             Admit Patient
// //           </button>
// //         </form>
// //       ) : (
// //         <div className="success-box">
// //           <h3>🎉 Admission Completed Successfully</h3>
// //         </div>
// //       )}
// //     </div>
// //   </div>
// // );

// //   // return (
// //   //   <div style={{ maxWidth: 600, margin: "2rem auto" }}>
// //   //     <ToastContainer />

// //   //     {!submitted ? (
// //   //       <form
// //   //         onSubmit={handleSubmit}
// //   //         style={{ padding: "2rem", border: "1px solid #ccc", borderRadius: 8 }}
// //   //       >
// //   //         <h2>IPD Admission</h2>

// //   //         <label>Patient</label>
// //   //         <input readOnly value={patientName} />

// //   //         <label>Doctor</label>
// //   //         <input readOnly value={doctorName} />

// //   //         <label>Ward</label>
// //   //         <select
// //   //           value={wardId}
// //   //           onChange={(e) => {
// //   //             setWardId(e.target.value);
// //   //             setBedNumber("");
// //   //           }}
// //   //         >
// //   //           <option value="">Select Ward</option>
// //   //           {wards.map((w) => (
// //   //             <option key={w._id} value={w._id}>
// //   //               {w.name}
// //   //             </option>
// //   //           ))}
// //   //         </select>

// //   //         <label>Bed Number</label>
// //   //         <select
// //   //           value={bedNumber}
// //   //           onChange={(e) => setBedNumber(e.target.value)}
// //   //           disabled={!wardId}
// //   //         >
// //   //           <option value="">Select a bed</option>

// //   //           {selectedWard?.beds?.map((b) => (
// //   //             <option
// //   //               key={b.bedNumber}
// //   //               value={b.bedNumber}
// //   //               disabled={b.status !== "available"}
// //   //             >
// //   //               Bed {b.bedNumber} — {b.status}
// //   //             </option>
// //   //           ))}

// //   //           {!selectedWard?.beds?.length && (
// //   //             <option disabled>No beds found</option>
// //   //           )}
// //   //         </select>

// //   //         <label>Room Category</label>
// //   //         <select
// //   //           value={roomCategoryId}
// //   //           onChange={(e) => setRoomCategoryId(e.target.value)}
// //   //         >
// //   //           <option value="">Select category</option>
// //   //           {roomCategories.map((c) => (
// //   //             <option key={c._id} value={c._id}>
// //   //               {c.name}
// //   //             </option>
// //   //           ))}
// //   //         </select>

// //   //         <label>Expected Discharge Date</label>
// //   //         <input
// //   //           type="date"
// //   //           value={expectedDischargeDate}
// //   //           onChange={(e) => setExpectedDischargeDate(e.target.value)}
// //   //         />

// //   //         <button type="submit" style={{ marginTop: "1rem" }}>
// //   //           Admit
// //   //         </button>
// //   //       </form>
// //   //     ) : (
// //   //       <h3>Admission Completed Successfully 🎉</h3>
// //   //     )}
// //   //   </div>
// //   // );
// // };

// // export default IPDAdmissionForm;

// import React, { useState, useEffect, useCallback } from "react";
// import axios from "axios";
// import { useNavigate, useLocation } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import socket from "../../context/socket";

// import "./IPDAdmissionForm.css";

// const IPDAdmissionForm = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const token = localStorage.getItem("jwt");
//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   // ✅ Pending IPD patients (jinki admission abhi nahi hui)
//   const [pending, setPending] = useState([]);
//   const [selectedVisitId, setSelectedVisitId] = useState("");
//   const [loadingPending, setLoadingPending] = useState(false);

//   const [wards, setWards] = useState([]);
//   const [roomCategories, setRoomCategories] = useState([]);

//   const [wardId, setWardId] = useState("");
//   const [bedNumber, setBedNumber] = useState("");
//   const [roomCategoryId, setRoomCategoryId] = useState("");
//   const [expectedDischargeDate, setExpectedDischargeDate] = useState("");

//   const [submitted, setSubmitted] = useState(false);

//   // ✅ Dropdown se chuna hua patient. Patient/visit/doctor ki sab id yahin se aati hain
//   const selected = pending.find((p) => p.visitId === selectedVisitId) || null;
//   const patientId = selected?.patientDbId || "";
//   const visitId = selected?.visitId || "";
//   const admittingDoctorId = selected?.admittingDoctorId || "";
//   const patientName = selected?.patientName || "";
//   const doctorName = selected?.doctorName || "";

//   const fetchPending = useCallback(
//     async (preselectVisitId) => {
//       try {
//         setLoadingPending(true);
//         const res = await axios.get(`${BASE_URL}/api/ipd/pending-admissions`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const list = res.data.pending || [];
//         setPending(list);

//         setSelectedVisitId((cur) => {
//           // kisi page se click karke aaye ho to wahi patient pehle se chuna hua
//           if (preselectVisitId && list.some((p) => p.visitId === preselectVisitId)) {
//             return preselectVisitId;
//           }
//           // pehle se chuna hua patient ab list me nahi hai (kisi ne admit kar diya) to hata do
//           return cur && list.some((p) => p.visitId === cur) ? cur : "";
//         });
//       } catch {
//         toast.error("Failed to load pending IPD patients");
//       } finally {
//         setLoadingPending(false);
//       }
//     },
//     [BASE_URL, token]
//   );

//   // 🔄 FETCH DATA
//   useEffect(() => {
//     fetchWards();
//     fetchRoomCategories();
//     fetchPending(location.state?.visit?._id);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // 🔔 SOCKET: naya advice aane par sirf LIST refresh hoti hai, form nahi bharta
//   useEffect(() => {
//     const onAdvice = () => {
//       toast.info("New IPD admission advice received");
//       setTimeout(() => fetchPending(), 500);
//     };
//     socket?.on("newIPDAdmissionAdvice", onAdvice);
//     return () => socket?.off("newIPDAdmissionAdvice", onAdvice);
//   }, [fetchPending]);

//   const fetchWards = async () => {
//     try {
//       const res = await axios.get(`${BASE_URL}/api/receptionist/wards`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setWards(res.data.wards || []);
//     } catch {
//       toast.error("Failed to load wards");
//     }
//   };

//   const fetchRoomCategories = async () => {
//     try {
//       const res = await axios.get(
//         `${BASE_URL}/api/receptionist/room-categories`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setRoomCategories(res.data.roomCategories || []);
//     } catch {
//       toast.error("Failed to load room categories");
//     }
//   };

//   // ✔ SUBMIT
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (
//       !patientId ||
//       !visitId ||
//       !wardId ||
//       !bedNumber ||
//       !roomCategoryId ||
//       !admittingDoctorId
//     ) {
//       return toast.error("All required fields must be filled.");
//     }

//     const payload = {
//       patientId,
//       visitId,
//       wardId,
//       bedNumber,
//       roomCategoryId,
//       admittingDoctorId,
//       expectedDischargeDate,
//     };

//     try {
//       await axios.post(`${BASE_URL}/api/ipd/admissions`, payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       toast.success("IPD Admission successful!");
//       setSubmitted(true);
//       fetchWards();
//       fetchPending(); // ye patient ab pending list se hat jayega

//       navigate(`/receptionist-dashboard/IPDAdmissionList/${patientId}`, {
//         state: { patientName },
//       });
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Admission failed");
//     }
//   };

//   const selectedWard = wards.find((w) => w._id === wardId);

//   return (
//     <div className="ipd-page">
//       <ToastContainer />

//       <div className="ipd-card">
//         <div className="ipd-header">
//           <h2>IPD Admission Form</h2>
//           <p>Admit patient to inpatient department</p>
//         </div>

//         {!submitted ? (
//           <form onSubmit={handleSubmit} className="ipd-form">
//             <div className="form-grid">
//               {/* ✅ PENDING IPD PATIENTS DROPDOWN */}
//               <div className="form-group" style={{ gridColumn: "1 / -1" }}>
//                 <label>
//                   Select Patient (Doctor advised IPD){" "}
//                   <span style={{ fontWeight: "normal", color: "#6b7280" }}>
//                     — {pending.length} pending
//                   </span>
//                   <button
//                     type="button"
//                     onClick={() => fetchPending()}
//                     disabled={loadingPending}
//                     style={{ marginLeft: 10 }}
//                   >
//                     {loadingPending ? "Loading..." : "Refresh"}
//                   </button>
//                 </label>
//                 <select
//                   value={selectedVisitId}
//                   onChange={(e) => setSelectedVisitId(e.target.value)}
//                 >
//                   <option value="">
//                     {pending.length ? "Choose Patient" : "No pending IPD advice"}
//                   </option>
//                   {pending.map((p) => (
//                     <option key={p.visitId} value={p.visitId}>
//                       {p.patientName}
//                       {p.patientCode ? ` (${p.patientCode})` : ""}
//                       {p.doctorName ? ` — Advised by ${p.doctorName}` : ""}
//                       {p.adviceDate
//                         ? ` — ${new Date(p.adviceDate).toLocaleDateString("en-IN")}`
//                         : ""}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label>Patient Name</label>
//                 <input readOnly value={patientName} />
//               </div>

//               <div className="form-group">
//                 <label>Doctor Name</label>
//                 <input readOnly value={doctorName} />
//               </div>

//               <div className="form-group" style={{ gridColumn: "1 / -1" }}>
//                 <label>Diagnosis / Complaint</label>
//                 <input
//                   readOnly
//                   value={selected?.diagnosis || selected?.chiefComplaint || ""}
//                 />
//               </div>

//               <div className="form-group">
//                 <label>Select Ward</label>
//                 <select
//                   value={wardId}
//                   onChange={(e) => {
//                     setWardId(e.target.value);
//                     setBedNumber("");
//                   }}
//                 >
//                   <option value="">Choose Ward</option>
//                   {wards.map((w) => (
//                     <option key={w._id} value={w._id}>
//                       {w.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label>Select Bed</label>
//                 <select
//                   value={bedNumber}
//                   onChange={(e) => setBedNumber(e.target.value)}
//                   disabled={!wardId}
//                 >
//                   <option value="">Choose Bed</option>

//                   {selectedWard?.beds?.map((b) => (
//                     <option
//                       key={b.bedNumber}
//                       value={b.bedNumber}
//                       disabled={b.status !== "available"}
//                     >
//                       Bed {b.bedNumber} — {b.status}
//                     </option>
//                   ))}

//                   {!selectedWard?.beds?.length && (
//                     <option disabled>No beds found</option>
//                   )}
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label>Room Category</label>
//                 <select
//                   value={roomCategoryId}
//                   onChange={(e) => setRoomCategoryId(e.target.value)}
//                 >
//                   <option value="">Choose Category</option>

//                   {roomCategories.map((c) => (
//                     <option key={c._id} value={c._id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label>Expected Discharge Date</label>
//                 <input
//                   type="date"
//                   value={expectedDischargeDate}
//                   onChange={(e) => setExpectedDischargeDate(e.target.value)}
//                 />
//               </div>
//             </div>

//             <button type="submit" className="admit-btn" disabled={!selected}>
//               Admit Patient
//             </button>
//           </form>
//         ) : (
//           <div className="success-box">
//             <h3>🎉 Admission Completed Successfully</h3>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default IPDAdmissionForm;

import React, { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import socket from "../../context/socket";
import "./IPDAddmissionform.css";

const IPDAdmissionForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("jwt");
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  // ✅ Pending IPD patients (jinki admission abhi nahi hui)
  const [pending, setPending] = useState([]);
  const [selectedVisitId, setSelectedVisitId] = useState("");
  const [loadingPending, setLoadingPending] = useState(false);

  const [wards, setWards] = useState([]);
  const [roomCategories, setRoomCategories] = useState([]);

  const [wardId, setWardId] = useState("");
  const [bedNumber, setBedNumber] = useState("");
  const [roomCategoryId, setRoomCategoryId] = useState("");
  const [expectedDischargeDate, setExpectedDischargeDate] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const printRef = useRef();

  // ✅ Dropdown se chuna hua patient. Patient/visit/doctor ki sab id yahin se aati hain
  const selected = pending.find((p) => p.visitId === selectedVisitId) || null;
  const patientId = selected?.patientDbId || "";
  const visitId = selected?.visitId || "";
  const admittingDoctorId = selected?.admittingDoctorId || "";
  const patientName = selected?.patientName || "";
  const doctorName = selected?.doctorName || "";

  const fetchPending = useCallback(
    async (preselectVisitId) => {
      try {
        setLoadingPending(true);
        const res = await axios.get(`${BASE_URL}/api/ipd/pending-admissions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const list = res.data.pending || [];
        setPending(list);

        setSelectedVisitId((cur) => {
          // kisi page se click karke aaye ho to wahi patient pehle se chuna hua
          if (preselectVisitId && list.some((p) => p.visitId === preselectVisitId)) {
            return preselectVisitId;
          }
          // pehle se chuna hua patient ab list me nahi hai (kisi ne admit kar diya) to hata do
          return cur && list.some((p) => p.visitId === cur) ? cur : "";
        });
      } catch {
        toast.error("Failed to load pending IPD patients");
      } finally {
        setLoadingPending(false);
      }
    },
    [BASE_URL, token]
  );

  // 🔄 FETCH DATA
  useEffect(() => {
    fetchWards();
    fetchRoomCategories();
    fetchPending(location.state?.visit?._id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 🔔 SOCKET: naya advice aane par sirf LIST refresh hoti hai, form nahi bharta
  useEffect(() => {
    const onAdvice = () => {
      toast.info("New IPD admission advice received");
      setTimeout(() => fetchPending(), 500);
    };
    socket?.on("newIPDAdmissionAdvice", onAdvice);
    return () => socket?.off("newIPDAdmissionAdvice", onAdvice);
  }, [fetchPending]);

  const fetchWards = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/receptionist/wards`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWards(res.data.wards || []);
    } catch {
      toast.error("Failed to load wards");
    }
  };

  const fetchRoomCategories = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/receptionist/room-categories`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRoomCategories(res.data.roomCategories || []);
    } catch {
      toast.error("Failed to load room categories");
    }
  };

  // ✔ SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !patientId ||
      !visitId ||
      !wardId ||
      !bedNumber ||
      !roomCategoryId ||
      !admittingDoctorId
    ) {
      return toast.error("All required fields must be filled.");
    }

    const payload = {
      patientId,
      visitId,
      wardId,
      bedNumber,
      roomCategoryId,
      admittingDoctorId,
      expectedDischargeDate,
    };

    try {
      await axios.post(`${BASE_URL}/api/ipd/admissions`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("IPD Admission successful!");
      setSubmitted(true);
      fetchWards();
      fetchPending(); // ye patient ab pending list se hat jayega

      navigate(`/receptionist-dashboard/IPDAdmissionList/${patientId}`, {
        state: { patientName },
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Admission failed");
    }
  };

  const selectedWard = wards.find((w) => w._id === wardId);

  return (
    <div className="ipd-page">
      <ToastContainer />

      {!submitted ? (
        <form onSubmit={handleSubmit} className="ipd-card">
          <div className="ipd-header">
            <h2 className="ipd-title">IPD Admission</h2>
            <p className="ipd-subtitle">Assign a ward, bed and room category</p>
          </div>

          <div className="ipd-grid">
            {/* ✅ PENDING IPD PATIENTS DROPDOWN */}
            <div className="ipd-field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="ipd-pending">
                Select Patient (Doctor advised IPD){" "}
                <span style={{ fontWeight: "normal", color: "#6b7280" }}>
                  — {pending.length} pending
                </span>
              </label>

              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <select
                  id="ipd-pending"
                  style={{ flex: 1, minWidth: 0 }}
                  value={selectedVisitId}
                  onChange={(e) => setSelectedVisitId(e.target.value)}
                >
                  <option value="">
                    {pending.length ? "Choose Patient" : "No pending IPD advice"}
                  </option>
                  {pending.map((p) => (
                    <option key={p.visitId} value={p.visitId}>
                      {p.patientName}
                      {p.patientCode ? ` (${p.patientCode})` : ""}
                      {p.doctorName ? ` — Advised by ${p.doctorName}` : ""}
                      {p.adviceDate
                        ? ` — ${new Date(p.adviceDate).toLocaleDateString("en-IN")}`
                        : ""}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => fetchPending()}
                  disabled={loadingPending}
                  style={{
                    padding: "8px 16px",
                    minHeight: 40,
                    background: "#6b7280",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {loadingPending ? "Loading..." : "Refresh"}
                </button>
              </div>
            </div>

            <div className="ipd-field">
              <label htmlFor="ipd-patient">Patient</label>
              <input id="ipd-patient" readOnly value={patientName} />
            </div>

            <div className="ipd-field">
              <label htmlFor="ipd-doctor">Doctor</label>
              <input id="ipd-doctor" readOnly value={doctorName} />
            </div>

            <div className="ipd-field" style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="ipd-diagnosis">Diagnosis / Complaint</label>
              <input
                id="ipd-diagnosis"
                readOnly
                value={selected?.diagnosis || selected?.chiefComplaint || ""}
              />
            </div>

            <div className="ipd-field">
              <label htmlFor="ipd-ward">Ward</label>
              <select id="ipd-ward"
                value={wardId}
                onChange={(e) => {
                  setWardId(e.target.value);
                  setBedNumber("");
                }}
              >
                <option value="">Select Ward</option>
                {wards.map((w) => (
                  <option key={w._id} value={w._id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="ipd-field">
              <label htmlFor="ipd-bed">Bed Number</label>
              <select id="ipd-bed"
                value={bedNumber}
                onChange={(e) => setBedNumber(e.target.value)}
                disabled={!wardId}
              >
                <option value="">Select a bed</option>

                {selectedWard?.beds?.map((b) => (
                  <option
                    key={b.bedNumber}
                    value={b.bedNumber}
                    disabled={b.status !== "available"}
                  >
                    Bed {b.bedNumber} — {b.status}
                  </option>
                ))}

                {!selectedWard?.beds?.length && (
                  <option disabled>No beds found</option>
                )}
              </select>
            </div>

            <div className="ipd-field">
              <label htmlFor="ipd-room">Room Category</label>
              <select id="ipd-room"
                value={roomCategoryId}
                onChange={(e) => setRoomCategoryId(e.target.value)}
              >
                <option value="">Select category</option>
                {roomCategories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="ipd-field">
              <label htmlFor="ipd-discharge">Expected Discharge Date</label>
              <input id="ipd-discharge"
                type="date"
                value={expectedDischargeDate}
                onChange={(e) => setExpectedDischargeDate(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="ipd-submit" disabled={!selected}>
            Admit
          </button>
        </form>
      ) : (
        <h3 className="ipd-success">Admission Completed Successfully 🎉</h3>
      )}
    </div>
  );
};

export default IPDAdmissionForm;