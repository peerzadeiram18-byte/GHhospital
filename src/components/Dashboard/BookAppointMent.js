
// // import React, {
// //   useEffect,
// //   useState
// // } from "react";

// // import axios from "axios";

// // import {
// //   Container,
// //   Typography,
// //   Grid,
// //   // Card,
// //   // CardContent,
// //   Button,
// //   MenuItem,
// //   TextField
// // } from "@mui/material";

// // import {
// //   toast,
// //   ToastContainer
// // } from "react-toastify";

// // import "react-toastify/dist/ReactToastify.css";

// // const BookAppointMent = () => {

// //   const BASE_URL =
// //     process.env.REACT_APP_BASE_URL;

// //   const [specialties,
// //   setSpecialties] = useState([]);

// //   const [doctors,
// //   setDoctors] = useState([]);

// //   const [specialtyId,
// //   setSpecialtyId] = useState("");

// //   const [doctorId,
// //   setDoctorId] = useState("");

// //   const [appointmentDate,
// //   setAppointmentDate] = useState("");

// //   const [slotTime,
// //   setSlotTime] = useState("");

// //   const user =
// //     JSON.parse(
// //       localStorage.getItem("user")
// //     );

// //   const token =
// //     localStorage.getItem("jwt");


// //   // =========================
// //   // FETCH SPECIALTIES
// //   // =========================

// //   useEffect(() => {

// //     fetchSpecialties();

// //   }, []);

// //   const fetchSpecialties =
// //   async () => {

// //     try {

// //       const res =
// //         await axios.get(

// //           `${BASE_URL}/api/receptionist/specialties`,
// //           {
// //             headers: {
// //               Authorization:
// //                 `Bearer ${token}`
// //             }
// //           }
// //         );

// //       setSpecialties(
// //         res.data.specialties || []
// //       );

// //     } catch (err) {

// //       console.log(err);
// //     }
// //   };


// //   // =========================
// //   // FETCH DOCTORS
// //   // =========================

// //   const fetchDoctors =
// //   async (id) => {

// //     try {

// //       const res =
// //         await axios.get(

// //           `${BASE_URL}/api/doctor/by-specialty/${id}`,

// //           {
// //             headers: {
// //               Authorization:
// //                 `Bearer ${token}`
// //             }
// //           }
// //         );

// //       setDoctors(
// //         res.data.doctors || []
// //       );

// //     } catch (err) {

// //       console.log(err);
// //     }
// //   };


// //   // =========================
// //   // BOOK APPOINTMENT
// //   // =========================

// // const handleBook = async () => {

// //   if (!specialtyId)
// //     return toast.error("Select Specialty");

// //   if (!doctorId)
// //     return toast.error("Select Doctor");

// //   if (!appointmentDate)
// //     return toast.error("Select Date");

// //   if (!slotTime)
// //     return toast.error("Enter Slot Time");

// //   try {
// //     await axios.post(
// //       `${BASE_URL}/api/appointments/create`,
// //       {
// //         existingPatientId: user.id,
// //         specialtyId,
// //         doctorId,
// //         appointmentDate,
// //         slotTime
// //       },
// //       {
// //         headers: {
// //           Authorization: `Bearer ${token}`
// //         }
// //       }
// //     );

// //     toast.success("Appointment booked successfully");

// //   } catch (err) {
// //     toast.error(
// //       err.response?.data?.message ||
// //       "Error booking appointment"
// //     );
// //   }
// // };


// // return (
// //   <div
// //     style={{
// //       background: "#F7F3EE",
// //       minHeight: "100vh",
// //       padding: "20px"
// //     }}
// //   >
// //     <div
// //       style={{
// //         maxWidth: "900px",
// //         margin: "30px auto",
// //         background: "#FFFDF9",
// //         padding: "40px",
// //         borderRadius: "20px",
// //         border: "1px solid #E8DCCB",
// //         boxShadow: "0 8px 24px rgba(139,94,60,0.12)"
// //       }}
// //     >
// //       <Typography
// //         variant="h3"
// //         sx={{
// //           textAlign: "center",
// //           color: "#8B5E3C",
// //           fontWeight: 700,
// //           mb: 5
// //         }}
// //       >
// //         Book Appointment
// //       </Typography>

// //       <Grid container spacing={3}>
// //         {/* Specialty */}
// //         <Grid item xs={12} md={6}>
// //           <TextField
// //             select
// //             fullWidth
// //             label="Select Specialty"
// //             value={specialtyId}
// //             onChange={(e) => {
// //               setSpecialtyId(e.target.value);
// //               fetchDoctors(e.target.value);
// //             }}
// //           >
// //             {specialties.map((s) => (
// //               <MenuItem
// //                 key={s._id}
// //                 value={s._id}
// //               >
// //                 {s.name}
// //               </MenuItem>
// //             ))}
// //           </TextField>
// //         </Grid>

// //         {/* Doctor */}
// //         <Grid item xs={12} md={6}>
// //           <TextField
// //             select
// //             fullWidth
// //             label="Select Doctor"
// //             value={doctorId}
// //             onChange={(e) =>
// //               setDoctorId(e.target.value)
// //             }
// //           >
// //             {doctors.map((d) => (
// //               <MenuItem
// //                 key={d._id}
// //                 value={d._id}
// //               >
// //                 {d.userId?.name}
// //               </MenuItem>
// //             ))}
// //           </TextField>
// //         </Grid>

// //         {/* Appointment Date */}
// //         <Grid item xs={12} md={6}>
// //           <TextField
// //             fullWidth
// //             type="date"
// //             label="Appointment Date"
// //             InputLabelProps={{
// //               shrink: true
// //             }}
// //             value={appointmentDate}
// //             onChange={(e) =>
// //               setAppointmentDate(
// //                 e.target.value
// //               )
// //             }
// //           />
// //         </Grid>

// //         {/* Slot Time */}
// //         <Grid item xs={12} md={6}>
// //           <TextField
// //             fullWidth
// //             label="Slot Time"
// //             placeholder="10:00 AM"
// //             value={slotTime}
// //             onChange={(e) =>
// //               setSlotTime(
// //                 e.target.value
// //               )
// //             }
// //           />
// //         </Grid>

// //         {/* Button */}
// //         <Grid item xs={12}>
// //           <Button
// //             variant="contained"
// //             fullWidth
// //             size="large"
// //             onClick={handleBook}
// //             sx={{
// //               height: "55px",
// //               background: "#8B5E3C",
// //               borderRadius: "10px",
// //               fontSize: "16px",
// //               fontWeight: 600,
// //               textTransform: "none",
// //               "&:hover": {
// //                 background: "#734A2F"
// //               }
// //             }}
// //           >
// //             Book Appointment
// //           </Button>
// //         </Grid>
// //       </Grid>
// //     </div>

// //     <ToastContainer />
// //   </div>
// // );

// //   // return (

// //   //   <Container
// //   //     maxWidth="md"
// //   //     sx={{ mt: 5 }}
// //   //   >

// //   //     <Typography
// //   //       variant="h4"
// //   //       sx={{
// //   //         mb: 4,
// //   //         fontWeight: "bold"
// //   //       }}
// //   //     >
// //   //       Book Appointment
// //   //     </Typography>

// //   //     <Card
// //   //       sx={{
// //   //         p: 4,
// //   //         borderRadius: 4
// //   //       }}
// //   //     >

// //   //       <Grid
// //   //         container
// //   //         spacing={3}
// //   //       >

// //   //         {/* SPECIALTY */}

// //   //         <Grid item xs={12}>

// //   //           <TextField
// //   //             select
// //   //             fullWidth
// //   //             label="Select Specialty"
// //   //             value={specialtyId}
// //   //             onChange={(e) => {

// //   //               setSpecialtyId(
// //   //                 e.target.value
// //   //               );

// //   //               fetchDoctors(
// //   //                 e.target.value
// //   //               );
// //   //             }}
// //   //           >

// //   //             {
// //   //               specialties.map(
// //   //                 (s) => (

// //   //                   <MenuItem
// //   //                     key={s._id}
// //   //                     value={s._id}
// //   //                   >
// //   //                     {s.name}
// //   //                   </MenuItem>
// //   //                 )
// //   //               )
// //   //             }

// //   //           </TextField>

// //   //         </Grid>



// //   //         {/* DOCTOR */}

// //   //         <Grid item xs={12}>

// //   //           <TextField
// //   //             select
// //   //             fullWidth
// //   //             label="Select Doctor"
// //   //             value={doctorId}
// //   //             onChange={(e) =>
// //   //               setDoctorId(
// //   //                 e.target.value
// //   //               )
// //   //             }
// //   //           >

// //   //             {
// //   //               doctors.map(
// //   //                 (d) => (

// //   //                   <MenuItem
// //   //                     key={d._id}
// //   //                     value={d._id}
// //   //                   >
// //   //                     {d.userId?.name}
// //   //                   </MenuItem>
// //   //                 )
// //   //               )
// //   //             }

// //   //           </TextField>

// //   //         </Grid>



// //   //         {/* DATE */}

// //   //         <Grid item xs={12} md={6}>

// //   //           <TextField
// //   //             type="date"
// //   //             fullWidth
// //   //             value={appointmentDate}
// //   //             onChange={(e) =>
// //   //               setAppointmentDate(
// //   //                 e.target.value
// //   //               )
// //   //             }
// //   //           />

// //   //         </Grid>



// //   //         {/* SLOT */}

// //   //         <Grid item xs={12} md={6}>

// //   //           <TextField
// //   //             fullWidth
// //   //             label="Slot Time"
// //   //             value={slotTime}
// //   //             onChange={(e) =>
// //   //               setSlotTime(
// //   //                 e.target.value
// //   //               )
// //   //             }
// //   //           />

// //   //         </Grid>



// //   //         {/* BUTTON */}

// //   //         <Grid item xs={12}>

// //   //           <Button
// //   //             variant="contained"
// //   //             fullWidth
// //   //             size="large"
// //   //             onClick={handleBook}
// //   //           >
// //   //             Book Appointment
// //   //           </Button>

// //   //         </Grid>

// //   //       </Grid>

// //   //     </Card>

// //   //     <ToastContainer />

// //   //   </Container>
// //   // );
// // };

// // export default BookAppointMent;



// import React, {
//   useEffect,
//   useState
// } from "react";

// import axios from "axios";

// import {
//   Typography,
//   Grid,
//   Button,
//   MenuItem,
//   TextField
// } from "@mui/material";

// import {
//   toast,
//   ToastContainer
// } from "react-toastify";

// import "react-toastify/dist/ReactToastify.css";
// import "./BookAppointment.css";

// // Styles the dropdown list (it renders in a portal, outside .ba-page)
// const MENU_PROPS = {
//   PaperProps: { className: "ba-menu-paper" }
// };

// const BookAppointMent = () => {

//   const BASE_URL =
//     process.env.REACT_APP_BASE_URL;

//   const [specialties,
//   setSpecialties] = useState([]);

//   const [doctors,
//   setDoctors] = useState([]);

//   const [specialtyId,
//   setSpecialtyId] = useState("");

//   const [doctorId,
//   setDoctorId] = useState("");

//   const [appointmentDate,
//   setAppointmentDate] = useState("");

//   const [slotTime,
//   setSlotTime] = useState("");

//   const user =
//     JSON.parse(
//       localStorage.getItem("user")
//     );

//   const token =
//     localStorage.getItem("jwt");


//   // =========================
//   // FETCH SPECIALTIES
//   // =========================

//   useEffect(() => {

//     fetchSpecialties();

//   }, []);

//   const fetchSpecialties =
//   async () => {

//     try {

//       const res =
//         await axios.get(

//           `${BASE_URL}/api/receptionist/specialties`,
//           {
//             headers: {
//               Authorization:
//                 `Bearer ${token}`
//             }
//           }
//         );

//       setSpecialties(
//         res.data.specialties || []
//       );

//     } catch (err) {

//       console.log(err);
//     }
//   };


//   // =========================
//   // FETCH DOCTORS
//   // =========================

//   const fetchDoctors =
//   async (id) => {

//     try {

//       const res =
//         await axios.get(

//           `${BASE_URL}/api/doctor/by-specialty/${id}`,

//           {
//             headers: {
//               Authorization:
//                 `Bearer ${token}`
//             }
//           }
//         );

//       setDoctors(
//         res.data.doctors || []
//       );

//     } catch (err) {

//       console.log(err);
//     }
//   };


//   // =========================
//   // BOOK APPOINTMENT
//   // =========================

// const handleBook = async () => {

//   if (!specialtyId)
//     return toast.error("Select Specialty");

//   if (!doctorId)
//     return toast.error("Select Doctor");

//   if (!appointmentDate)
//     return toast.error("Select Date");

//   if (!slotTime)
//     return toast.error("Enter Slot Time");

//   try {
//     await axios.post(
//       `${BASE_URL}/api/appointments/create`,
//       {
//         existingPatientId: user.id,
//         specialtyId,
//         doctorId,
//         appointmentDate,
//         slotTime
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     toast.success("Appointment booked successfully");

//   } catch (err) {
//     toast.error(
//       err.response?.data?.message ||
//       "Error booking appointment"
//     );
//   }
// };


// return (
//   <div className="ba-page">
//     <div className="ba-card">
//       <Typography
//         variant="h3"
//         className="ba-title"
//       >
//         Book Appointment
//       </Typography>

//       {/* className="ba-grid" is the only JSX change: it lets the CSS
//           turn the MUI Grid into an overflow-free CSS grid */}
//       <Grid container spacing={3} className="ba-grid">
//         {/* Specialty */}
//         <Grid item xs={12} md={6}>
//           <TextField
//             select
//             fullWidth
//             className="ba-field"
//             label="Select Specialty"
//             value={specialtyId}
//             SelectProps={{ MenuProps: MENU_PROPS }}
//             onChange={(e) => {
//               setSpecialtyId(e.target.value);
//               fetchDoctors(e.target.value);
//             }}
//           >
//             {specialties.map((s) => (
//               <MenuItem
//                 key={s._id}
//                 value={s._id}
//               >
//                 {s.name}
//               </MenuItem>
//             ))}
//           </TextField>
//         </Grid>

//         {/* Doctor */}
//         <Grid item xs={12} md={6}>
//           <TextField
//             select
//             fullWidth
//             className="ba-field"
//             label="Select Doctor"
//             value={doctorId}
//             SelectProps={{ MenuProps: MENU_PROPS }}
//             onChange={(e) =>
//               setDoctorId(e.target.value)
//             }
//           >
//             {doctors.map((d) => (
//               <MenuItem
//                 key={d._id}
//                 value={d._id}
//               >
//                 {d.userId?.name}
//               </MenuItem>
//             ))}
//           </TextField>
//         </Grid>

//         {/* Appointment Date */}
//         <Grid item xs={12} md={6}>
//           <TextField
//             fullWidth
//             className="ba-field"
//             type="date"
//             label="Appointment Date"
//             InputLabelProps={{
//               shrink: true
//             }}
//             value={appointmentDate}
//             onChange={(e) =>
//               setAppointmentDate(
//                 e.target.value
//               )
//             }
//           />
//         </Grid>

//         {/* Slot Time */}
//         <Grid item xs={12} md={6}>
//           <TextField
//             fullWidth
//             className="ba-field"
//             label="Slot Time"
//             placeholder="10:00 AM"
//             value={slotTime}
//             onChange={(e) =>
//               setSlotTime(
//                 e.target.value
//               )
//             }
//           />
//         </Grid>

//         {/* Button */}
//         <Grid item xs={12}>
//           <Button
//             variant="contained"
//             fullWidth
//             size="large"
//             className="ba-btn"
//             onClick={handleBook}
//           >
//             Book Appointment
//           </Button>
//         </Grid>
//       </Grid>
//     </div>

//     <ToastContainer />
//   </div>
// );
// };

// export default BookAppointMent;

import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

import {
  Typography,
  Grid,
  Button,
  MenuItem,
  TextField,
  CircularProgress
} from "@mui/material";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./BookAppointment.css";

// =====================================
// API CONFIGURATION
// =====================================

// const BASE_URL = (
//   process.env.REACT_APP_BASE_URL || "http://localhost:9002"
// ).replace(/\/+$/, "");

// const MENU_PROPS = {
//   PaperProps: {
//     className: "ba-menu-paper",
//     style: {
//       maxHeight: 300
//     }
//   }
// };

const BASE_URL = (
  process.env.REACT_APP_BASE_URL || "https://api.kloudhms.bookyourresearch.com"
).replace(/\/+$/, "");

const MENU_PROPS = {
  PaperProps: {
    className: "ba-menu-paper",
    style: {
      maxHeight: 300
    }
  }
};

// =====================================
// RESPONSE ARRAY HELPER
// =====================================

const getArrayFromResponse = (data) => {
  if (Array.isArray(data)) {
    return data;
  }

  if (!data || typeof data !== "object") {
    return [];
  }

  const possibleKeys = [
    "doctors",
    "doctor",
    "specialties",
    "specialty",
    "result",
    "data"
  ];

  for (const key of possibleKeys) {
    if (Array.isArray(data[key])) {
      return data[key];
    }
  }

  if (data.data && typeof data.data === "object") {
    return getArrayFromResponse(data.data);
  }

  if (data.result && typeof data.result === "object") {
    return getArrayFromResponse(data.result);
  }

  return [];
};

// =====================================
// GET SPECIALTY NAME
// =====================================

const getSpecialtyName = (specialty) => {
  return (
    specialty?.name ||
    specialty?.specialtyName ||
    specialty?.title ||
    ""
  );
};

// =====================================
// GET DOCTOR NAME
// =====================================

const getDoctorName = (doctor) => {
  return (
    doctor?.userId?.name ||
    doctor?.user?.name ||
    doctor?.employeeId?.name ||
    doctor?.doctorId?.name ||
    doctor?.name ||
    doctor?.doctorName ||
    doctor?.fullName ||
    "Doctor name unavailable"
  );
};

// =====================================
// GET DOCTOR ID
// =====================================

const getDoctorId = (doctor) => {
  if (typeof doctor?.doctorId === "string") {
    return doctor.doctorId;
  }

  return (
    doctor?._id ||
    doctor?.id ||
    doctor?.doctorId?._id ||
    doctor?.doctor?._id ||
    ""
  );
};

// =====================================
// LOCAL DATE
// =====================================

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// =====================================
// MAIN COMPONENT
// =====================================

const BookAppointMent = () => {
  const [specialties, setSpecialties] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [specialtyId, setSpecialtyId] = useState("");
  const [doctorId, setDoctorId] = useState("");

  const [appointmentDate, setAppointmentDate] = useState("");
  const [slotTime, setSlotTime] = useState("");

  const [loadingSpecialties, setLoadingSpecialties] = useState(false);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [booking, setBooking] = useState(false);

  const [specialtyError, setSpecialtyError] = useState("");
  const [doctorError, setDoctorError] = useState("");

  // =====================================
  // AUTHENTICATION
  // =====================================

  const getHeaders = () => {
    const token = localStorage.getItem("jwt");

    return {
      Authorization: `Bearer ${token}`
    };
  };

  // =====================================
  // GET LOGGED-IN PATIENT
  // =====================================

  const getLoggedInUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch (error) {
      console.error("User parsing error:", error);
      return null;
    }
  };

  // =====================================
  // FETCH SPECIALTIES
  // =====================================

  const fetchSpecialties = useCallback(async () => {
    setLoadingSpecialties(true);
    setSpecialtyError("");

    try {
      const token = localStorage.getItem("jwt");

      if (!token) {
        throw new Error("Please login again. Authentication token not found.");
      }

      const response = await axios.get(
        `${BASE_URL}/api/receptionist/specialties`,
        {
          headers: getHeaders(),
          withCredentials: true
        }
      );

      console.log("SPECIALTIES RESPONSE:", response.data);

      const list = getArrayFromResponse(response.data);

      setSpecialties(list);

      if (list.length === 0) {
        setSpecialtyError("No specialties available.");
      }
    } catch (error) {
      console.error(
        "SPECIALTY ERROR:",
        error.response?.data || error
      );

      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to load specialties.";

      setSpecialtyError(message);
      toast.error(message);
    } finally {
      setLoadingSpecialties(false);
    }
  }, []);

  // =====================================
  // FETCH DOCTORS BY SPECIALTY
  // =====================================

  const fetchDoctors = async (selectedSpecialtyId) => {
    setDoctors([]);
    setDoctorId("");
    setDoctorError("");

    if (!selectedSpecialtyId) {
      return;
    }

    const selectedSpecialty = specialties.find(
      (item) =>
        String(item._id || item.id) === String(selectedSpecialtyId)
    );

    if (!selectedSpecialty) {
      setDoctorError("Selected specialty not found.");
      return;
    }

    const specialtyName = getSpecialtyName(selectedSpecialty);

    setLoadingDoctors(true);

    try {
      const headers = getHeaders();

      // First try with specialty ID.
      const idUrl =
        `${BASE_URL}/api/doctor/by-specialty/${encodeURIComponent(selectedSpecialtyId)}`;

      console.log("DOCTOR API - SPECIALTY ID:", idUrl);

      let doctorList = [];

      try {
        const response = await axios.get(idUrl, {
          headers,
          withCredentials: true
        });

        console.log("DOCTORS RESPONSE BY ID:", response.data);

        doctorList = getArrayFromResponse(response.data);
      } catch (idError) {
        console.warn(
          "Doctor search by specialty ID failed:",
          idError.response?.data || idError.message
        );
      }

      // If no doctors found by ID, try specialty name.
      // AddUser currently saves specialty as specialty.name.
      if (doctorList.length === 0 && specialtyName) {
        const nameUrl =
          `${BASE_URL}/api/doctor/by-specialty/${encodeURIComponent(specialtyName)}`;

        console.log("DOCTOR API - SPECIALTY NAME:", nameUrl);

        try {
          const response = await axios.get(nameUrl, {
            headers,
            withCredentials: true
          });

          console.log("DOCTORS RESPONSE BY NAME:", response.data);

          doctorList = getArrayFromResponse(response.data);
        } catch (nameError) {
          console.warn(
            "Doctor search by specialty name failed:",
            nameError.response?.data || nameError.message
          );
        }
      }

      // Remove invalid records and duplicate doctors.
      const validDoctors = doctorList.filter((doctor) => {
        return getDoctorId(doctor);
      });

      const uniqueDoctors = [
        ...new Map(
          validDoctors.map((doctor) => [
            getDoctorId(doctor),
            doctor
          ])
        ).values()
      ];

      console.log("FINAL DOCTOR LIST:", uniqueDoctors);

      setDoctors(uniqueDoctors);

      if (uniqueDoctors.length === 0) {
        setDoctorError(
          `No doctors found for ${specialtyName}. Please check the doctor specialty in the backend.`
        );
      }
    } catch (error) {
      console.error(
        "FETCH DOCTORS ERROR:",
        error.response?.data || error
      );

      setDoctorError(
        error.response?.data?.message ||
        "Unable to load doctors."
      );
    } finally {
      setLoadingDoctors(false);
    }
  };

  // =====================================
  // LOAD SPECIALTIES
  // =====================================

  useEffect(() => {
    fetchSpecialties();
  }, [fetchSpecialties]);

  // =====================================
  // SPECIALTY CHANGE
  // =====================================

  const handleSpecialtyChange = (event) => {
    const selectedId = event.target.value;

    setSpecialtyId(selectedId);
    setDoctorId("");
    setDoctors([]);
    setDoctorError("");

    fetchDoctors(selectedId);
  };

  // =====================================
  // BOOK APPOINTMENT
  // =====================================

  const handleBook = async () => {
    const token = localStorage.getItem("jwt");
    const user = getLoggedInUser();

    if (!token) {
      toast.error("Please login again.");
      return;
    }

    if (!user) {
      toast.error("Patient information not found. Please login again.");
      return;
    }

    const patientId = user.id || user._id;

    if (!patientId) {
      toast.error("Patient ID not found.");
      return;
    }

    if (!specialtyId) {
      toast.error("Please select specialty.");
      return;
    }

    if (!doctorId) {
      toast.error("Please select doctor.");
      return;
    }

    if (!appointmentDate) {
      toast.error("Please select appointment date.");
      return;
    }

    if (appointmentDate < getTodayDate()) {
      toast.error("Past appointment dates are not allowed.");
      return;
    }

    if (!slotTime.trim()) {
      toast.error("Please enter appointment slot time.");
      return;
    }

    setBooking(true);

    try {
      const payload = {
        existingPatientId: patientId,
        specialtyId: specialtyId,
        doctorId: doctorId,
        appointmentDate: appointmentDate,
        slotTime: slotTime.trim()
      };

      console.log("BOOKING PAYLOAD:", payload);

      const response = await axios.post(
        `${BASE_URL}/api/appointments/create`,
        payload,
        {
          headers: {
            ...getHeaders(),
            "Content-Type": "application/json"
          },
          withCredentials: true
        }
      );

      console.log("BOOKING RESPONSE:", response.data);

      toast.success(
        response.data?.message ||
        "Appointment booked successfully!"
      );

      // Reset fields
      setSpecialtyId("");
      setDoctorId("");
      setDoctors([]);
      setAppointmentDate("");
      setSlotTime("");
      setDoctorError("");
    } catch (error) {
      console.error(
        "BOOKING ERROR:",
        error.response?.data || error
      );

      toast.error(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Unable to book appointment."
      );
    } finally {
      setBooking(false);
    }
  };

  // =====================================
  // UI
  // =====================================

  return (
    <div className="ba-page">
      <div className="ba-card">

        <div className="ba-header">
          <Typography variant="h4" className="ba-title">
            Book Appointment
          </Typography>

          <Typography className="ba-subtitle">
            Select your specialty, doctor and preferred appointment time.
          </Typography>
        </div>

        <Grid container spacing={3} className="ba-grid">

          {/* SPECIALTY */}

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              className="ba-field"
              label="Select Specialty"
              value={specialtyId}
              onChange={handleSpecialtyChange}
              disabled={loadingSpecialties}
              SelectProps={{
                MenuProps: MENU_PROPS
              }}
            >
              {loadingSpecialties && (
                <MenuItem disabled>
                  Loading specialties...
                </MenuItem>
              )}

              {!loadingSpecialties && specialties.length === 0 && (
                <MenuItem disabled>
                  No specialties available
                </MenuItem>
              )}

              {specialties.map((specialty) => {
                const id = specialty._id || specialty.id;

                if (!id) return null;

                return (
                  <MenuItem key={id} value={id}>
                    {getSpecialtyName(specialty) || "Unnamed Specialty"}
                  </MenuItem>
                );
              })}
            </TextField>

            {specialtyError && (
              <Typography className="ba-error">
                {specialtyError}
              </Typography>
            )}
          </Grid>

          {/* DOCTOR */}

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              className="ba-field"
              label="Select Doctor"
              value={doctorId}
              onChange={(event) => {
                setDoctorId(event.target.value);
                setDoctorError("");
              }}
              disabled={!specialtyId || loadingDoctors}
              SelectProps={{
                MenuProps: MENU_PROPS
              }}
            >
              {!specialtyId && (
                <MenuItem disabled>
                  First select specialty
                </MenuItem>
              )}

              {loadingDoctors && (
                <MenuItem disabled>
                  Loading doctors...
                </MenuItem>
              )}

              {!loadingDoctors &&
                specialtyId &&
                doctors.length === 0 && (
                  <MenuItem disabled>
                    No doctors available
                  </MenuItem>
                )}

              {!loadingDoctors &&
                doctors.map((doctor) => {
                  const id = getDoctorId(doctor);

                  return (
                    <MenuItem key={id} value={id}>
                      {getDoctorName(doctor)}
                    </MenuItem>
                  );
                })}
            </TextField>

            {loadingDoctors && (
              <Typography className="ba-info">
                <CircularProgress size={13} sx={{ mr: 1 }} />
                Loading doctors...
              </Typography>
            )}

            {doctorError && (
              <Typography className="ba-error">
                {doctorError}
              </Typography>
            )}

            {!loadingDoctors && doctors.length > 0 && (
              <Typography className="ba-success">
                {doctors.length} doctor(s) available
              </Typography>
            )}
          </Grid>

          {/* APPOINTMENT DATE */}

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              className="ba-field"
              type="date"
              label="Appointment Date"
              InputLabelProps={{
                shrink: true
              }}
              inputProps={{
                min: getTodayDate()
              }}
              value={appointmentDate}
              onChange={(event) =>
                setAppointmentDate(event.target.value)
              }
            />
          </Grid>

          {/* SLOT TIME */}

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              className="ba-field"
              label="Slot Time"
              placeholder="10:00 AM"
              value={slotTime}
              onChange={(event) =>
                setSlotTime(event.target.value)
              }
            />
          </Grid>

          {/* BOOK BUTTON */}

          <Grid item xs={12}>
            <Button
              variant="contained"
              fullWidth
              size="large"
              className="ba-btn"
              onClick={handleBook}
              disabled={
                booking ||
                loadingDoctors ||
                loadingSpecialties
              }
            >
              {booking ? (
                <>
                  <CircularProgress
                    size={19}
                    color="inherit"
                    sx={{ mr: 1 }}
                  />
                  Booking...
                </>
              ) : (
                "Book Appointment"
              )}
            </Button>
          </Grid>

        </Grid>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />
    </div>
  );
};

export default BookAppointMent;
