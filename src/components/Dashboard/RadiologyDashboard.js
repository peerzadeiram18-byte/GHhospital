// import React, { useState } from "react";
// import {
//   Box,
//   Drawer,
//   List,
//   ListItemButton,
//   ListItemText,
//   Typography,
//   Toolbar,
//   AppBar,
//   CssBaseline,
//   Paper,
//   Button
// } from "@mui/material";

// import { useNavigate } from "react-router-dom";

// import PendingRadiologyOrders from "./PendingRadiologyOrders";

// const drawerWidth = 240;

// const RadiologyDashboard = () => {

//   const [selectedPage,setSelectedPage] =
//     useState("dashboard");

//   const navigate = useNavigate();

//   const handleLogout = () => {

//     localStorage.removeItem("jwt");
//     localStorage.removeItem("user");

//     navigate("/");

//   };

//   const renderPage = () => {

//     switch(selectedPage)
//     {
//       case "orders":
//         return <PendingRadiologyOrders />;

//       default:
//         return (
//           <Box>

//             <Typography
//               variant="h4"
//               fontWeight="bold"
//             >
//               Radiology Dashboard
//             </Typography>

//             <Typography sx={{mt:2}}>
//               Welcome To Radiology Department
//             </Typography>

//           </Box>
//         );
//     }
//   };

//   return (
//     <Box sx={{display:"flex"}}>

//       <CssBaseline/>

//       <AppBar
//         position="fixed"
//         sx={{
//           width:`calc(100% - ${drawerWidth}px)`,
//           ml:`${drawerWidth}px`
//         }}
//       >
//         <Toolbar
//           sx={{
//             display:"flex",
//             justifyContent:"space-between"
//           }}
//         >
//           <Typography variant="h6">
//             Radiology Panel
//           </Typography>

//           <Button
//             color="error"
//             variant="contained"
//             onClick={handleLogout}
//           >
//             Logout
//           </Button>

//         </Toolbar>
//       </AppBar>

//       <Drawer
//         variant="permanent"
//         sx={{
//           width:drawerWidth,
//           flexShrink:0,

//           "& .MuiDrawer-paper":{
//             width:drawerWidth,
//             background:"#0f172a",
//             color:"#fff"
//           }
//         }}
//       >
//         <Toolbar/>

//         <Typography
//           variant="h5"
//           sx={{
//             textAlign:"center",
//             p:2,
//             fontWeight:"bold"
//           }}
//         >
//           Radiology
//         </Typography>

//         <List>

//           <ListItemButton
//             onClick={()=>
//               setSelectedPage("dashboard")
//             }
//           >
//             <ListItemText
//               primary="Dashboard"
//             />
//           </ListItemButton>

//           <ListItemButton
//             onClick={()=>
//               setSelectedPage("orders")
//             }
//           >
//             <ListItemText
//               primary="Pending Orders"
//             />
//           </ListItemButton>

//         </List>

//       </Drawer>

//       <Box
//         component="main"
//         sx={{
//           flexGrow:1,
//           p:4,
//           background:"#f1f5f9",
//           minHeight:"100vh"
//         }}
//       >
//         <Toolbar/>

//         <Paper
//           elevation={3}
//           sx={{
//             p:3,
//             borderRadius:3
//           }}
//         >
//           {renderPage()}
//         </Paper>

//       </Box>

//     </Box>
//   );
// };

// export default RadiologyDashboard;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  LocalHospitalRounded,
  DashboardRounded,
  PendingActionsRounded,
  NotificationsNoneRounded,
  MenuRounded,
  CloseRounded,
  LogoutRounded,
  AccountCircleRounded,
} from "@mui/icons-material";

import PendingRadiologyOrders from "./PendingRadiologyOrders";

import "./RadioLogyDashboard.css";

// Desktop = persistent sidebar. Below this width (tablet + mobile) the
// sidebar becomes a slide-in drawer. MUST match the 1024px media query in
// RadioLogyDashboard.css (min-width: 1024px <-> max-width: 1023.98px).
const DESKTOP_QUERY = "(min-width: 1024px)";
const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

// Sidebar items. "key" is the value stored in selectedPage.
const MENU = [
  { label: "Dashboard", key: "dashboard", icon: DashboardRounded },
  { label: "Pending Orders", key: "orders", icon: PendingActionsRounded },
];

const RadiologyDashboard = () => {
  const [selectedPage, setSelectedPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop);

  const navigate = useNavigate();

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

  // Same logout logic as before
  const handleLogout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");

    navigate("/");
  };

  // Same page switching as before; also closes the drawer on tablet/mobile
  const handleSelectPage = (page) => {
    setSelectedPage(page);
    if (!isDesktop()) setSidebarOpen(false);
  };

  const renderPage = () => {
    switch (selectedPage) {
      case "orders":
        return (
          <div className="rad-page-card">
            <PendingRadiologyOrders />
          </div>
        );

      default:
        return (
          <div className="rad-welcome">
            <h2>Radiology Dashboard</h2>
            <p>Welcome To Radiology Department</p>
          </div>
        );
    }
  };

  return (
    <div className="rad-layout">
      {/* SIDEBAR */}
      <aside
        className={`rad-sidebar ${
          sidebarOpen ? "rad-sidebar-open" : "rad-sidebar-closed"
        }`}
      >
        <div className="rad-brand">
          <div className="rad-logo">
            <LocalHospitalRounded />
          </div>
          <div className="rad-brand-text">
            <h2>CarePlus</h2>
            <span>Radiology desk</span>
          </div>
        </div>

        <div className="rad-sidebar-scroll">
          <p className="rad-sidebar-heading">Radiology</p>

          <nav className="rad-sidebar-nav" aria-label="Radiology navigation">
            {MENU.map((item) => {
              const Icon = item.icon;
              const isActive = selectedPage === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  className={`rad-link ${isActive ? "active" : ""}`}
                  onClick={() => handleSelectPage(item.key)}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="rad-nav-icon" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="rad-sidebar-bottom">
          <button
            type="button"
            className="rad-link rad-logout"
            onClick={handleLogout}
          >
            <LogoutRounded className="rad-nav-icon" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main
        className={`rad-main ${
          sidebarOpen ? "rad-main-expanded" : "rad-main-full"
        }`}
      >
        <header className="rad-topbar">
          <div className="rad-topbar-left">
            <button
              type="button"
              className="rad-toggle"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <CloseRounded /> : <MenuRounded />}
            </button>

            <div className="rad-topbar-title">
              <h3>Radiology Panel</h3>
              <p>Welcome to CarePlus Hospital</p>
            </div>
          </div>

          <div className="rad-topbar-right">
            <button
              type="button"
              className="rad-icon-btn"
              aria-label="Notifications"
            >
              <NotificationsNoneRounded />
              <span className="rad-notification-dot" />
            </button>

            <div className="rad-profile">
              <div className="rad-avatar">
                <AccountCircleRounded />
              </div>
              <div className="rad-profile-details">
                <h4>Radiologist</h4>
                <span>Radiology</span>
              </div>
            </div>
          </div>
        </header>

        <section className="rad-content">{renderPage()}</section>
      </main>

      {/* DRAWER OVERLAY (tablet + mobile only, hidden on desktop by CSS) */}
      {sidebarOpen && (
        <div className="rad-overlay" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
};

export default RadiologyDashboard;