// import React from "react";
//  import { Container, Typography, Grid, Card, CardContent, Button } from "@mui/material";
//   import { useNavigate } from "react-router-dom";
//    const PatientDashboard = () => { const navigate = useNavigate();
//      const user = JSON.parse( localStorage.getItem("user") );
//       return ( <Container maxWidth="lg" sx={{ mt: 5 }} > 
//       <Typography variant="h4" sx={{ fontWeight: "bold", mb: 5 }} >
//          Welcome {user?.name} </Typography> 
//          <Grid container spacing={4} > {/* BOOK APPOINTMENT */}
//              <Grid item xs={12} md={6}>
//                  <Card sx={{ borderRadius: 4, boxShadow: 4 }} > 
//                     <CardContent> 
//                         <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }} >
//                              Book Appointment </Typography>
//                               <Typography sx={{ mb: 3 }}> Search doctors and book appointments. </Typography> <Button variant="contained" onClick={() => navigate( "/patient-dashboard/book-appointment" ) } > Book Now </Button>
//                                </CardContent> </Card> </Grid> {/* MY APPOINTMENTS */} 
//                                <Grid item xs={12} md={6}> <Card sx={{ borderRadius: 4, boxShadow: 4 }} > 
//                                 <CardContent> <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }} >
//                                      My Appointments </Typography>
//                                       <Typography sx={{ mb: 3 }}> View upcoming and old appointments.
//                                          </Typography> <Button variant="contained" color="secondary"
//                                           onClick={() => navigate( "/patient-dashboard/my-appointments" ) } >
//                                              View </Button> </CardContent> </Card> </Grid> 
//                                              </Grid> </Container> ); };
                                             
//  export default PatientDashboard;

import React from "react";
import { useNavigate } from "react-router-dom";
import {
  EventAvailableRounded,
  EventNoteRounded,
  ArrowForwardRounded,
} from "@mui/icons-material";

import "./PatientDashboard.css";

const PatientDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="pd-page">
      <div className="pd-container">
        <header className="pd-header">
          <p className="pd-eyebrow">Patient portal</p>
          <h1 className="pd-title">Welcome {user?.name}</h1>
          <p className="pd-subtitle">
            Manage your appointments quickly and easily.
          </p>
        </header>

        <div className="pd-grid">
          {/* BOOK APPOINTMENT */}
          <div className="pd-card">
            <div className="pd-card-icon" aria-hidden="true">
              <EventAvailableRounded />
            </div>
            <h2 className="pd-card-title">Book Appointment</h2>
            <p className="pd-card-text">Search doctors and book appointments.</p>
            <button
              type="button"
              className="pd-btn pd-btn-primary"
              onClick={() => navigate("/patient-dashboard/book-appointment")}
            >
              Book Now
              <ArrowForwardRounded className="pd-btn-icon" aria-hidden="true" />
            </button>
          </div>

          {/* MY APPOINTMENTS */}
          <div className="pd-card">
            <div className="pd-card-icon" aria-hidden="true">
              <EventNoteRounded />
            </div>
            <h2 className="pd-card-title">My Appointments</h2>
            <p className="pd-card-text">View upcoming and old appointments.</p>
            <button
              type="button"
              className="pd-btn pd-btn-outline"
              onClick={() => navigate("/patient-dashboard/my-appointments")}
            >
              View
              <ArrowForwardRounded className="pd-btn-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;