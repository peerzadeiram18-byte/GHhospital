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
// } from "@mui/material";

// import CreateSonography from "./CreateSonography";
// import SonographyList from "./SonographyList";
// // import SonographyBulkUpload from "./SonographyBulkUpload";

// import { Button } from "@mui/material";
// import { useNavigate } from "react-router-dom";


// const drawerWidth = 240;

// const SonographyDashboard = () => {
//   const [selectedPage, setSelectedPage] =
//     useState("dashboard");

//   // =========================
//   // PAGE RENDER
//   // =========================


//   const navigate = useNavigate();

// const handleLogout = () => {
//   localStorage.removeItem("jwt");
//   localStorage.removeItem("user");
//   localStorage.removeItem("currentVisitId");

//   navigate("/");
// };

//   const renderPage = () => {
//     switch (selectedPage) {
//       case "create":
//         return <CreateSonography />;

//       case "list":
//         return <SonographyList />;

//     //       case "bulk":
//     //   return <SonographyBulkUpload />;  

//       default:
//         return (
//           <Box>
//             <Typography variant="h4" fontWeight="bold">
//               Sonography Dashboard
//             </Typography>

//             <Typography sx={{ mt: 2 }}>
//               Welcome to Sonography Panel
//             </Typography>
//           </Box>
//         );
//     }
//   };

//   return (
//     <Box sx={{ display: "flex" }}>
//       <CssBaseline />

//       {/* ========================= */}
//       {/* TOP NAVBAR */}
//       {/* ========================= */}

//       <AppBar
//         position="fixed"
//         sx={{
//           width: `calc(100% - ${drawerWidth}px)`,
//           ml: `${drawerWidth}px`,
//           backgroundColor: "#1976d2",
//         }}
//       >


// <Toolbar
//   sx={{
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   }}
// >
//   <Typography variant="h6" noWrap>
//     Sonography Panel
//   </Typography>

//   <Button
//     variant="contained"
//     color="error"
//     onClick={handleLogout}
//   >
//     Logout
//   </Button>
// </Toolbar>


//         {/* <Toolbar>
//           <Typography variant="h6" noWrap>
//             Sonography Panel
//           </Typography>
//         </Toolbar> */}
//       </AppBar>

//       {/* ========================= */}
//       {/* LEFT SIDEBAR */}
//       {/* ========================= */}

//       <Drawer
//         variant="permanent"
//         sx={{
//           width: drawerWidth,
//           flexShrink: 0,

//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             backgroundColor: "#0f172a",
//             color: "white",
//           },
//         }}
//       >
//         <Toolbar />

//         <Box sx={{ overflow: "auto" }}>

//           {/* TITLE */}

//           <Typography
//             variant="h5"
//             sx={{
//               p: 3,
//               fontWeight: "bold",
//               textAlign: "center",
//             }}
//           >
//             Sonography
//           </Typography>

//           {/* MENU */}

//           <List>

//             <ListItemButton
//               onClick={() =>
//                 setSelectedPage("dashboard")
//               }
//             >
//               <ListItemText primary="Dashboard" />
//             </ListItemButton>

//             <ListItemButton
//               onClick={() =>
//                 setSelectedPage("create")
//               }
//             >
//               <ListItemText primary="Create Sonography" />
//             </ListItemButton>

//             <ListItemButton
//               onClick={() =>
//                 setSelectedPage("list")
//               }
//             >
//               <ListItemText primary="Sonography List" />
//             </ListItemButton>

//             {/* <ListItemButton
//   onClick={() =>
//     setSelectedPage("bulk")
//   }
// >
//   <ListItemText primary="Bulk Upload" />
// </ListItemButton> */}

//           </List>
//         </Box>
//       </Drawer>

//       {/* ========================= */}
//       {/* RIGHT CONTENT */}
//       {/* ========================= */}

//       <Box
//         component="main"
//         sx={{
//           flexGrow: 1,
//           backgroundColor: "#f1f5f9",
//           minHeight: "100vh",
//           p: 4,
//         }}
//       >
//         <Toolbar />

//         <Paper
//           elevation={3}
//           sx={{
//             p: 4,
//             borderRadius: 4,
//           }}
//         >
//           {renderPage()}
//         </Paper>
//       </Box>
//     </Box>
//   );
// };

// export default SonographyDashboard;



import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  GraphicEqRounded,
  DashboardRounded,
  AddCircleOutlineRounded,
  FormatListBulletedRounded,
  NotificationsNoneRounded,
  MenuRounded,
  CloseRounded,
  LogoutRounded,
  AccountCircleRounded,
} from "@mui/icons-material";

import CreateSonography from "./CreateSonography";
import SonographyList from "./SonographyList";
// import SonographyBulkUpload from "./SonographyBulkUpload";

import "./SonographyDashboard.css";

// Must match the 1024px media query in SonographyDashboard.css
const DESKTOP_QUERY = "(min-width: 1024px)";
const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

// Sidebar menu. `key` is the value stored in selectedPage.
const MENU = [
  { key: "dashboard", label: "Dashboard", icon: DashboardRounded },
  { key: "create", label: "Create Sonography", icon: AddCircleOutlineRounded },
  { key: "list", label: "Sonography List", icon: FormatListBulletedRounded },
  // { key: "bulk", label: "Bulk Upload", icon: UploadFileRounded },
];

const PAGE_TITLES = {
  dashboard: "Sonography Dashboard",
  create: "Create Sonography",
  list: "Sonography List",
  // bulk: "Bulk Upload",
};

const SonographyDashboard = () => {
  const [selectedPage, setSelectedPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop);

  const toggleRef = useRef(null);
  const navigate = useNavigate();

  // =========================
  // LOGOUT (unchanged)
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    localStorage.removeItem("currentVisitId");

    navigate("/");
  };

  // Keep the sidebar state correct on resize / rotation
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => setSidebarOpen(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // While the drawer is open as an overlay: lock scroll, Esc closes
  useEffect(() => {
    if (!sidebarOpen || isDesktop()) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSidebarOpen(false);
        // FIX: give focus back to the toggle so keyboard users aren't lost
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen]);

  // Change page, and close the drawer on tablet/mobile
  const goToPage = (key) => {
    setSelectedPage(key);
    if (!isDesktop()) setSidebarOpen(false);
  };

  // =========================
  // PAGE RENDER (unchanged)
  // =========================
  const renderPage = () => {
    switch (selectedPage) {
      case "create":
        return <CreateSonography />;

      case "list":
        return <SonographyList />;

      // case "bulk":
      //   return <SonographyBulkUpload />;

      default:
        return (
          <div className="sd-welcome">
            <h2>Sonography Dashboard</h2>
            <p>Welcome to Sonography Panel</p>
          </div>
        );
    }
  };

  return (
    <div className="sd-layout">
      {/* SIDEBAR */}
      <aside
        id="sd-sidebar"
        className={`sd-sidebar ${sidebarOpen ? "sd-sidebar-open" : "sd-sidebar-closed"}`}
      >
        <div className="sd-brand">
          <div className="sd-logo">
            <GraphicEqRounded />
          </div>
          <div className="sd-brand-text">
            <h2>CarePlus</h2>
            <span>Sonography</span>
          </div>
        </div>

        <div className="sd-sidebar-scroll">
          <p className="sd-sidebar-heading">Imaging</p>

          <nav className="sd-sidebar-nav" aria-label="Sonography navigation">
            {MENU.map((item) => {
              const Icon = item.icon;
              const isActive = selectedPage === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  className={`sd-link ${isActive ? "active" : ""}`}
                  onClick={() => goToPage(item.key)}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="sd-nav-icon" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sd-sidebar-bottom">
          <button
            type="button"
            className="sd-link sd-logout"
            onClick={handleLogout}
          >
            <LogoutRounded className="sd-nav-icon" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className={`sd-main ${sidebarOpen ? "sd-main-expanded" : "sd-main-full"}`}>
        <header className="sd-topbar">
          <div className="sd-topbar-left">
            <button
              ref={toggleRef}
              type="button"
              className="sd-toggle"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
              aria-expanded={sidebarOpen}
              aria-controls="sd-sidebar"
            >
              {sidebarOpen ? <CloseRounded /> : <MenuRounded />}
            </button>

            <div className="sd-topbar-title">
              <h3>Sonography Panel</h3>
              <p>{PAGE_TITLES[selectedPage] || "Welcome to CarePlus Hospital"}</p>
            </div>
          </div>

          <div className="sd-topbar-right">
            <button
              type="button"
              className="sd-icon-btn"
              aria-label="Notifications"
            >
              <NotificationsNoneRounded />
              <span className="sd-notification-dot" />
            </button>

            <div className="sd-profile">
              <div className="sd-avatar">
                <AccountCircleRounded />
              </div>
              <div className="sd-profile-details">
                <h4>Sonographer</h4>
                <span>Radiology</span>
              </div>
            </div>
          </div>
        </header>

        <section className="sd-content">
          {/* key re-mounts the card on page change so the entrance animation replays */}
          <div className="sd-panel" key={selectedPage}>
            {renderPage()}
          </div>
        </section>
      </main>

      {/* DRAWER OVERLAY (tablet + mobile only) */}
      {sidebarOpen && (
        <div
          className="sd-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default SonographyDashboard;








