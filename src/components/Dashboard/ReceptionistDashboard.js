// import React, { useState } from 'react';
// import {
//   AppBar, Toolbar, Typography, Box, Drawer, List, ListItem, ListItemText,
//   CssBaseline, Divider, Avatar, ListItemIcon, IconButton, useMediaQuery
// } from '@mui/material';
// import {
//   Home as HomeIcon,
//   Person as PersonIcon,
//   Settings as SettingsIcon,
//   Logout as LogoutIcon,
//   Menu as MenuIcon,
//   AssignmentInd as ReceptionIcon,
//   LocalPharmacy as PharmacyIcon,
//   Hotel as IpdIcon,
//   Science as LabIcon,
//   EventNote as OpdIcon,
//   ReceiptLong as BillingIcon,
//   BabyChangingStation as OtIcon,
//   Visibility as ViewIcon,
//   Update as UpdateIcon,
//   PlaylistAddCheck as AdmissionIcon,
//   ListAlt as ListIcon,
//   Inventory as ProcedureIcon,
//   Assignment as AnesthesiaIcon,
//   ChildCare as LabourRoomIcon,
//   Payment as PaymentIcon,
//   History as HistoryIcon,
//   Receipt as ViewBillIcon,
//   HowToReg as PatientIcon,
//   MedicalInformation as VisitIcon
// }from '@mui/icons-material';

// import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
// import { useTheme } from '@mui/material/styles';
// import { useNavigate } from 'react-router-dom';
// import { Outlet } from 'react-router-dom';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useParams } from 'react-router-dom';
// // import SocketContext from '../../context/SocketContext';
// const drawerWidth = 260;


// const ReceptionistDashboard = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState('');
//   const [isMenuHovered, setIsMenuHovered] = useState(false);

//   const { patientId } = useParams();
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
// const navigate = useNavigate();

// const handleNav = (path,menuLabel) => {
//   const token = localStorage.getItem('jwt');
 
//   if (token && token !== "null") {
//       setActiveMenu(menuLabel); 
//     navigate(path);
//     if (isMobile) setMobileOpen(false);
//   } else {
//   toast.error("Please login first.");

//   }
// };


// const drawerContent = (
//  <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
//   <Box sx={{ flexGrow: 1 }}>
//     <List sx={{ py: 1 }}>
//       {[
//         { label: "Patient", path: "/receptionist-dashboard/patient-form", icon: <IpdIcon /> },
//         { label: "ViewPatient", path: "/receptionist-dashboard/viewPatient", icon: <PersonIcon /> },
// // {
// //   label: "Appointment Booking",
// //   path: "/receptionist-dashboard/appointments",icon: <PersonIcon />
// // },

// {
//   label: "Appointment List",
//   path: "/receptionist-dashboard/appointment-list",icon: <PersonIcon />
// },

// // {
// //   label: "Queue Management",
// //   path: "/receptionist-dashboard/queue-management",icon: <PersonIcon />
// // },
//         { label: "Patient Visits Viewer", path: "/receptionist-dashboard/patient-visits-viewer", icon: <PharmacyIcon /> },
//         //  { label: "Update Patient Satus", path: "/receptionist-dashboard/UpdatePatientStatus", icon: <UpdateIcon /> },
//         { label: "IPD Admission Form", path: "/receptionist-dashboard/IPDAdmissionForm", icon: <AdmissionIcon /> },
//          { label: "IPD Admission List", path: `/receptionist-dashboard/IPDAdmissionList/${patientId}`, icon: <ListIcon /> },
//         { label: "ProcedureForm", path: "/receptionist-dashboard/ProcedureForm", icon: <ProcedureIcon /> },
//          { label: "AnesthesiaForm", path: "/receptionist-dashboard/AnesthesiaForm", icon: <AnesthesiaIcon /> },
//         { label: "ViewAnesthesiaForm", path: "/receptionist-dashboard/ViewAnesthesiaForm", icon: <AnesthesiaIcon /> },
//         { label: "LabourRoom", path: "/receptionist-dashboard/LabourRoom", icon: <LabourRoomIcon /> },
//         { label: "ViewLabourRoom", path: "/receptionist-dashboard/ViewLabourRoom", icon: <LabourRoomIcon /> },
  
//         { label: "Billing", path: "/receptionist-dashboard/Billing", icon: <BillingIcon /> },
//         { label: "ViewBill", path: "/receptionist-dashboard/ViewBill", icon: <ViewBillIcon /> },
//         // { label: "PaymentForm", path: "/receptionist-dashboard/PaymentForm", icon: <PaymentIcon /> },
//               { label: "DischargePatient", path: "/receptionist-dashboard/DischargePatient", icon: <LabIcon /> },
//         { label: "BillPaymentHistory", path: "/receptionist-dashboard/BillPaymentHistory", icon: <HistoryIcon /> },
//       ].map(({ label, path, icon }) => (
//         <ListItem
//           key={label}
//           button
//           onClick={() => handleNav(path, label)}
//           sx={{
//             px: 3,
//             py: 1,
//              cursor: 'pointer',
//             // backgroundColor: activeMenu === label ? '#e3f2fd' : 'transparent',
//             // borderLeft: activeMenu === label ? '4px solid #1976d2' : 'none',

//             backgroundColor:
//   activeMenu === label ? '#e0f2f1' : 'transparent',

// borderLeft:
//   activeMenu === label ? '4px solid #00695c' : 'none',
//             // '&:hover': {
//             //   backgroundColor: '#f5f5f5',
//             // }
//             '&:hover': {
//   backgroundColor: '#f1f8f7',
// }
//           }}
//         >
//           {/* <ListItemIcon sx={{ color: activeMenu === label ? '#1976d2' : 'inherit', minWidth: 36 }}> */}

//           <ListItemIcon
//   sx={{
//     color: activeMenu === label ? '#00695c' : '#455a64',
//     minWidth: 36
//   }}
// >
//             {icon}
//           </ListItemIcon>
//           <ListItemText
//             primary={label}
//             primaryTypographyProps={{
//               fontWeight: 500,
//               // color: activeMenu === label ? '#1976d2' : 'inherit'
//               color: activeMenu === label ? '#00695c' : '#37474f'
//             }}
//           />
//         </ListItem>
//       ))}
//     </List>
//   </Box>

//   {/* 🚪 Logout at bottom */}
 
// </Box>

// );


//   return (
// <Box>


//       {/* AppBar */}
//       {/* <AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: 'purple' }}> */}

//       <AppBar
//   position="fixed"
//   sx={{
//     zIndex: 1201,
//     background: "linear-gradient(90deg, #00695c, #0b7a6e)",
//     boxShadow: "0 4px 15px rgba(0,105,92,0.25)"
//   }}
// >
// <Toolbar
//   sx={{
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     px: 2,
//     minHeight: '64px',
//   }}
// >
//   {/* Left side: Menu + Title */}
//  <Box
//   onMouseEnter={() => setIsMenuHovered(true)}
//   onMouseLeave={() => setIsMenuHovered(false)}
//   sx={{
//     width: 48,
//     height: 48,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     cursor: 'pointer'
//   }}
// >


//   <IconButton
//   color="inherit"
//   onClick={() => setMobileOpen(prev => !prev)}
//   edge="start"
//   sx={{
//     backgroundColor: 'rgba(255,255,255,0.15)',
//     color: '#fff',
//     transition: '0.3s',

//     '&:hover': {
//       backgroundColor: 'rgba(255,255,255,0.25)',
//       transform: 'scale(1.05)',
//     }
//   }}
// >
//   <MenuIcon />
// </IconButton>
  
//     {/* <IconButton
//       color="inherit"
//       onClick={() => setMobileOpen(prev => !prev)}
//       edge="start"
//       sx={{

//         background: '#ffffff',
// borderRight: '1px solid #b2dfdb',
// boxShadow: '4px 0 15px rgba(0,105,92,0.08)',
//         // backgroundColor: 'rgba(255,255,255,0.2)',
//         // transform: 'scale(1.1)',
//         // transition: 'all 0.2s ease-in-out',
//       }}
//     >
//       <MenuIcon />
//     </IconButton> */}
  
// </Box>

//   {/* Right side: Logout */}
//   <Box sx={{ display: 'flex', alignItems: 'center' }}>
//     {/* <IconButton
//       color="inherit"
//       onClick={() => {
//         localStorage.removeItem("jwt");
//         window.location.href = "/";
//       }}
//       edge="end"
//       title="Logout"
//     >
//       <LogoutIcon />
//     </IconButton> */}

//     <IconButton
//   color="inherit"
//   onClick={() => {
//     localStorage.removeItem("jwt");
//     window.location.href = "/";
//   }}
//   sx={{
//     '&:hover': {
//       backgroundColor: 'rgba(255,255,255,0.15)',
//       transform: 'scale(1.05)'
//     },
//     transition: '0.3s'
//   }}
// >
//   <LogoutIcon />
// </IconButton>

//   </Box>
// </Toolbar>

//       </AppBar>

//       {/* Sidebar - Responsive */}
//       <Box component="nav">
// <Drawer
//   variant="temporary" // ← Always temporary
//   open={mobileOpen}   // ← Controlled only by state
//   onClose={() => setMobileOpen(false)}
//   ModalProps={{ keepMounted: true }}
//   sx={{
//     '& .MuiDrawer-paper': {
//       width: drawerWidth,
//       boxSizing: 'border-box',
//       background: 'rgba(255,255,255,0.95)',
//       backdropFilter: 'blur(10px)',
//       borderRight: '1px solid #e0e0e0',
//       paddingTop: '64px',
//       alignItems: 'flex-start',
//     },
//   }}
// >
//   {drawerContent}
// </Drawer>

//       </Box>


//       {/* Main Content */}
//       {/* <Box
//   component="main"
//   sx={{
//     p: 3,
//     width:"100%"
//   }}
// > */}

// <Box
//   component="main"
//   sx={{
//     p: 3,
//     width: "100%",
//     minHeight: "100vh",
//     backgroundColor: "#f4f8f7"
//   }}
// >

//         <Toolbar />
      
//         {/* <Typography variant="body1" sx={{ mb: 2 }}> */}

//   <Typography
//   variant="h5"
//   sx={{
//     color: "#00695c",
//     fontWeight: 700,
//     mb: 3,
//     mt: 1
//   }}
// >
//   Hospital Management System
// </Typography>
// <div style={{ display: 'flex' }}>
//       {/* Sidebar here */}
//       <div style={{ flex: 1 }}>
//         <ToastContainer position="top-right" autoClose={3000} />
//         {/* <SocketContext/> ✅ Socket logic */}
//       </div>
//     </div>
//          <Outlet />
//          <ToastContainer position="top-right" autoClose={3000} />

//       </Box>
//     </Box>
//   );
// };

// export default  ReceptionistDashboard;

import React, { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  LocalHospitalRounded,
  PeopleAltRounded,
  EventNoteRounded,
  HotelRounded,
  ScienceRounded,
  ChildCareRounded,
  ReceiptLongRounded,
  NotificationsNoneRounded,
  MenuRounded,
  CloseRounded,
  LogoutRounded,
  KeyboardArrowDownRounded,
  AccountCircleRounded,
} from "@mui/icons-material";

import "./ReceptionistDashboard.css";

const BASE = "/receptionist-dashboard";

// Desktop = persistent sidebar. Below this width (tablet + mobile) the
// sidebar becomes a slide-in drawer. MUST match the 1024px media query in
// ReceptionistDashboard.css (min-width: 1024px <-> max-width: 1023.98px).
const DESKTOP_QUERY = "(min-width: 1024px)";
const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

// Sidebar modules. Remove any child you do not want to show.
const MODULES = [
  {
    label: "Patients",
    icon: PeopleAltRounded,
    children: [
      { label: "Patient Registration", to: "patient-form" },
      { label: "View Patients", to: "viewPatient" },
    ],
  },
  {
    label: "Appointments & Visits",
    icon: EventNoteRounded,
    children: [
      { label: "Appointment List", to: "appointment-list" },
      { label: "Patient Visits Viewer", to: "patient-visits-viewer" },
    ],
  },
  {
    label: "IPD",
    icon: HotelRounded,
    children: [
      { label: "IPD Admission Form", to: "IPDAdmissionForm" },
      { label: "IPD Admission List", to: "IPDAdmissionList" },
      { label: "Discharge Patient", to: "DischargePatient" },
    ],
  },
  {
    label: "Procedures",
    icon: ScienceRounded,
    children: [
      { label: "Procedure Form", to: "ProcedureForm" },
      { label: "Anesthesia Form", to: "AnesthesiaForm" },
      { label: "View Anesthesia Form", to: "ViewAnesthesiaForm" },
    ],
  },
  {
    label: "Labour Room",
    icon: ChildCareRounded,
    children: [
      { label: "Labour Room", to: "LabourRoom" },
      { label: "View Labour Room", to: "ViewLabourRoom" },
    ],
  },
  {
    label: "Billing",
    icon: ReceiptLongRounded,
    children: [
      { label: "Create Bill", to: "Billing" },
      { label: "View Bill", to: "ViewBill" },
      { label: "Bill Payment History", to: "BillPaymentHistory" },
    ],
  },
];

const isChildActive = (pathname, to) =>
  pathname === `${BASE}/${to}` || pathname.startsWith(`${BASE}/${to}/`);

const ReceptionistDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop);
  const [openMenu, setOpenMenu] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  // Close the drawer on tablet/mobile after navigating
  useEffect(() => {
    if (!isDesktop()) setSidebarOpen(false);
  }, [location.pathname]);

  // Keep the sidebar state correct when the window is resized or the
  // device is rotated (open on desktop, closed as a drawer otherwise)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => setSidebarOpen(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // While the drawer is open as an overlay: lock page scroll, allow Esc to close
  useEffect(() => {
    if (!sidebarOpen || isDesktop()) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen]);

  // Open the module that contains the current page
  useEffect(() => {
    const active = MODULES.find((m) =>
      m.children.some((c) => isChildActive(location.pathname, c.to))
    );
    if (active) setOpenMenu(active.label);
  }, [location.pathname]);

  // Block navigation when there is no login token (same check as before)
  const guardNav = (e) => {
    const token = localStorage.getItem("jwt");
    if (!token || token === "null") {
      e.preventDefault();
      toast.error("Please login first.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    navigate("/");
  };

  const atRoot =
    location.pathname === BASE || location.pathname === `${BASE}/`;

  return (
    <div className="rd-layout">
      {/* SIDEBAR */}
      <aside
        className={`rd-sidebar ${sidebarOpen ? "rd-sidebar-open" : "rd-sidebar-closed"}`}
      >
        <div className="rd-brand">
          <div className="rd-logo">
            <LocalHospitalRounded />
          </div>
          <div className="rd-brand-text">
            <h2>CarePlus</h2>
            <span>Receptionist desk</span>
          </div>
        </div>

        <div className="rd-sidebar-scroll">
          <p className="rd-sidebar-heading">Front desk</p>

          <nav className="rd-sidebar-nav" aria-label="Receptionist navigation">
            {MODULES.map((module) => {
              const Icon = module.icon;
              const isOpen = openMenu === module.label;
              const isActive = module.children.some((c) =>
                isChildActive(location.pathname, c.to)
              );

              return (
                <div className="rd-module" key={module.label}>
                  <button
                    type="button"
                    className={`rd-link rd-module-button ${isActive || isOpen ? "active" : ""}`}
                    onClick={() => setOpenMenu(isOpen ? "" : module.label)}
                    aria-expanded={isOpen}
                  >
                    <Icon className="rd-nav-icon" />
                    <span>{module.label}</span>
                    <KeyboardArrowDownRounded
                      className={`rd-arrow ${isOpen ? "rd-arrow-open" : ""}`}
                    />
                  </button>

                  <div className={`rd-submenu ${isOpen ? "rd-submenu-open" : ""}`}>
                    {module.children.map((item) => (
                      <NavLink
                        key={item.to}
                        to={`${BASE}/${item.to}`}
                        onClick={guardNav}
                        className={({ isActive: active }) =>
                          `rd-submenu-link ${active ? "rd-submenu-active" : ""}`
                        }
                      >
                        <span className="rd-submenu-dot" />
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>
        </div>

        <div className="rd-sidebar-bottom">
          <button
            type="button"
            className="rd-link rd-logout"
            onClick={handleLogout}
          >
            <LogoutRounded className="rd-nav-icon" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className={`rd-main ${sidebarOpen ? "rd-main-expanded" : "rd-main-full"}`}>
        <header className="rd-topbar">
          <div className="rd-topbar-left">
            <button
              type="button"
              className="rd-toggle"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <CloseRounded /> : <MenuRounded />}
            </button>

            <div className="rd-topbar-title">
              <h3>Receptionist Dashboard</h3>
              <p>Welcome to CarePlus Hospital</p>
            </div>
          </div>

          <div className="rd-topbar-right">
            <button
              type="button"
              className="rd-icon-btn"
              aria-label="Notifications"
            >
              <NotificationsNoneRounded />
              <span className="rd-notification-dot" />
            </button>

            <div className="rd-profile">
              <div className="rd-avatar">
                <AccountCircleRounded />
              </div>
              <div className="rd-profile-details">
                <h4>Receptionist</h4>
                <span>Front desk</span>
              </div>
            </div>
          </div>
        </header>

        <section className="rd-content">
          {atRoot && (
            <div className="rd-welcome">
              <h2>Good to see you</h2>
              <p>Pick a section from the sidebar to register a patient, book a visit, or create a bill.</p>
            </div>
          )}
          <Outlet />
        </section>
      </main>

      {/* DRAWER OVERLAY (tablet + mobile only, hidden on desktop by CSS) */}
      {sidebarOpen && (
        <div className="rd-overlay" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
};

export default ReceptionistDashboard;