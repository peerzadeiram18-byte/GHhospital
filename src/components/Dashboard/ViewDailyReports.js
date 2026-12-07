// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useLocation } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import {
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   IconButton,
//   Menu,
//   MenuItem
// } from '@mui/material'; // NEW: For dropdown & dialog
// import MoreVertIcon from '@mui/icons-material/MoreVert'; // NEW: Icon for dropdown

// const ViewDailyReports = () => {
//   const location = useLocation();
//   const token = localStorage.getItem('jwt');
//   const { ipdAdmissionId } = location.state || {};

//   const [patientsWithReports, setPatientsWithReports] = useState([]);
//   const [singleAdmissionReports, setSingleAdmissionReports] = useState([]);
//   const [selectedPatient, setSelectedPatient] = useState(null); // NEW
//   const [dialogOpen, setDialogOpen] = useState(false); // NEW

//   const [anchorEl, setAnchorEl] = useState(null); // NEW
//   const [menuPatient, setMenuPatient] = useState(null); // NEW
//     const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const handleOpenDialog = (patient) => {
//     setSelectedPatient(patient);
//     setDialogOpen(true);
//   };

//   const handleCloseDialog = () => {
//     setDialogOpen(false);
//     setSelectedPatient(null);
//   };

//   useEffect(() => {
//     const fetchSingleAdmissionReports = async () => {
//       try {
//         const res = await axios.get(`${BASE_URL}/api/ipd/reports/${ipdAdmissionId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setSingleAdmissionReports(res.data.reports || []);
//       } catch (err) {
//         toast.error('Failed to load report');
//       }
//     };

//     const fetchAllReports = async () => {
//       try {
//         const patientRes = await axios.get(`${BASE_URL}/api/receptionist/patients`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         const allPatients = patientRes.data.patients || [];
//         const admittedPatientsWithReports = [];

//         for (const patient of allPatients) {
//           const ipdRes = await axios.get(`${BASE_URL}/api/ipd/admissions/${patient._id}`, {
//             headers: { Authorization: `Bearer ${token}` },
//           });

//           const admittedAdmissions = (ipdRes.data.admissions || []).filter(adm => adm.status === 'Admitted');

//           const enrichedAdmissions = [];

//           for (const admission of admittedAdmissions) {
//             const reportRes = await axios.get(`${BASE_URL}/api/ipd/reports/${admission._id}`, {
//               headers: { Authorization: `Bearer ${token}` },
//             });

//             enrichedAdmissions.push({
//               ...admission,
//               reports: reportRes.data.reports || [],
//             });
//           }

//           if (enrichedAdmissions.length > 0) {
//             admittedPatientsWithReports.push({
//               patient,
//               admissions: enrichedAdmissions,
//             });
//           }
//         }

//         setPatientsWithReports(admittedPatientsWithReports);
//       } catch (err) {
//         toast.error('Failed to load daily reports');
//       }
//     };

//     if (ipdAdmissionId) {
//       fetchSingleAdmissionReports();
//     } else {
//       fetchAllReports();
//     }
//   }, [ipdAdmissionId, token]);

//   return (
//     <div style={{ maxWidth: '1000px', margin: '2rem auto', padding: '1rem' }}>
//       <ToastContainer />
//       <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
//         {ipdAdmissionId ? 'Daily Reports for Admission' : 'All Daily Reports for Admitted Patients'}
//       </h2>

//       {ipdAdmissionId ? (
//         singleAdmissionReports.length === 0 ? (
//           <p style={{ textAlign: 'center', color: '#888' }}>No reports found.</p>
//         ) : (
//           singleAdmissionReports.map((report, index) => (
//             <div key={report._id} style={styles.reportCard}>
//               <h4 style={{ marginBottom: '1rem', color: '#007BFF' }}>
//                 Report #{singleAdmissionReports.length - index}
//               </h4>
//               <p><strong>Date:</strong> {new Date(report.reportDateTime).toLocaleString()}</p>
//      <p>
//   <strong>Recorded By:</strong> 
//   {report.recordedByUserId?.userId?.name} 
//   ({report.recordedByUserId?.userId?.role})
// </p>


//               <ul style={{ paddingLeft: '1.2rem' }}>
//                 <li><strong>Temperature:</strong> {report.vitals?.temperature}</li>
//                 <li><strong>Pulse:</strong> {report.vitals?.pulse}</li>
//                 <li><strong>BP:</strong> {report.vitals?.bp}</li>
//                 <li><strong>Respiratory Rate:</strong> {report.vitals?.respiratoryRate}</li>
//               </ul>
//               <p><strong>Nurse Notes:</strong> {report.nurseNotes}</p>
//               <p><strong>Treatments:</strong> {report.treatmentsAdministeredText}</p>
//               <p><strong>Medicines:</strong> {report.medicineConsumptionText}</p>
//             </div>
//           ))
//         )
//       ) : (
//         patientsWithReports.length === 0 ? (
//           <p style={{ textAlign: 'center', color: '#888' }}>No admitted patients with reports found.</p>
//         ) : (
//           patientsWithReports.map(({ patient, admissions }) => (
//             <div key={patient._id} style={{ marginBottom: '2.5rem' }}>
//             <div style={styles.patientHeaderContainer}>
//   <h3 style={styles.patientName}>
//     👤 {patient.fullName}
//   </h3>
//   <IconButton
//     style={styles.iconButton}
//     onClick={(event) => {
//       setAnchorEl(event.currentTarget);
//       setMenuPatient(patient);
//     }}
//   >
//     <MoreVertIcon />
//   </IconButton>
// </div>


//               {/* Menu for dialog open */}
//               <Menu
//                 anchorEl={anchorEl}
//                 open={Boolean(anchorEl) && menuPatient?._id === patient._id}
//                 onClose={() => setAnchorEl(null)}
//               >
//                 <MenuItem onClick={() => {
//                   setAnchorEl(null);
//                   handleOpenDialog({ patient, admissions });
//                 }}>
//                   View All Reports
//                 </MenuItem>
//               </Menu>

            
//             </div>
//           ))
//         )
//       )}

//       {/* Dialog for all reports of selected patient */}
//      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
//   <DialogTitle style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//     All Reports for {selectedPatient?.patient?.fullName}
//     <IconButton onClick={handleCloseDialog}>
//       ✖️
//     </IconButton>
//   </DialogTitle>
//   <DialogContent dividers>
//     {selectedPatient?.admissions?.map(adm => (
//       <div key={adm._id} style={{ marginBottom: '2rem' }}>
//         <h4 style={{ color: '#28a745' }}>
//           Admission — Ward: {adm.wardId?.name}, Bed: {adm.bedNumber}
//         </h4>
//         {adm.reports.length === 0 ? (
//           <p style={{ color: '#999' }}>No reports yet for this admission.</p>
//         ) : (
//           adm.reports.map((report, idx) => (
//             <div key={report._id} style={styles.dialogReportCard}>
//               <p><strong>Report {adm.reports.length - idx}</strong> — {new Date(report.reportDateTime).toLocaleString()}</p>
//              <p><strong>Recorded By:</strong> 
//   {report.recordedByUserId?.userId?.name} 
//   ({report.recordedByUserId?.userId?.role})
// </p>

//               <ul style={{ paddingLeft: '1.2rem' }}>
//                 <li><strong>Temperature:</strong> {report.vitals?.temperature}</li>
//                 <li><strong>Pulse:</strong> {report.vitals?.pulse}</li>
//                 <li><strong>BP:</strong> {report.vitals?.bp}</li>
//                 <li><strong>Respiratory Rate:</strong> {report.vitals?.respiratoryRate}</li>
//               </ul>
//               <p><strong>Nurse Notes:</strong> {report.nurseNotes}</p>
//               <p><strong>Treatments:</strong> {report.treatmentsAdministeredText}</p>
//               <p><strong>Medicines:</strong> {report.medicineConsumptionText}</p>
//             </div>
//           ))
//         )}
//       </div>
//     ))}
//   </DialogContent>
// </Dialog>

//     </div>
//   );
// };

// const styles = {
//   reportCard: {
//     border: '1px solid #e0e0e0',
//     borderRadius: '8px',
//     padding: '1.5rem',
//     marginBottom: '1.5rem',
//     boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
//     backgroundColor: '#fff',
//   },
//   inlineReportCard: {
//     border: '1px solid #ddd',
//     padding: '1.2rem',
//     borderRadius: '8px',
//     marginBottom: '1rem',
//     backgroundColor: '#f9f9f9',
//   },
//   patientHeaderContainer: {
//   position: 'relative',
//   borderBottom: '2px solid #007BFF',
//   width: '100%',
//   marginBottom: '1rem',
//   paddingBottom: '0.5rem',
// },

// patientName: {
//   margin: 0,
//   color: '#333',
//   fontSize: '1.25rem',
//   fontWeight: 600,
// },

// iconButton: {
//   position: 'absolute',
//   top: 0,
//   right: 0,
//   padding: '4px',
// },

//   dialogReportCard: {
//     border: '1px solid #ccc',
//     padding: '1rem',
//     borderRadius: '6px',
//     marginBottom: '1.5rem',
//     backgroundColor: '#fff',
//   },
// };

// export default ViewDailyReports;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery
} from '@mui/material'; // For dropdown & dialog
import { useTheme } from '@mui/material/styles';
import MoreVertIcon from '@mui/icons-material/MoreVert'; // Icon for dropdown
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import EventNoteRoundedIcon from '@mui/icons-material/EventNoteRounded';

import './ViewDailyReports.css';

// Locale-aware, compact date + time (e.g. "4 Dec 2026, 10:30 am")
const dateTimeFmt = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});
const formatDateTime = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? 'N/A' : dateTimeFmt.format(d);
};

// Show a dash instead of an empty box when a vital wasn't recorded
const vital = (v) => (v === undefined || v === null || v === '' ? '—' : v);

// Same fields as before, shown in one shared layout (page cards + dialog cards)
const ReportDetails = ({ report }) => (
  <>
    <p className="vdr-recorded">
      <strong>Recorded By:</strong>{' '}
      {report.recordedByUserId?.userId?.name} ({report.recordedByUserId?.userId?.role})
    </p>

    <div className="vdr-vitals">
      <div className="vdr-vital">
        <span>Temperature</span>
        <strong>{vital(report.vitals?.temperature)}</strong>
      </div>
      <div className="vdr-vital">
        <span>Pulse</span>
        <strong>{vital(report.vitals?.pulse)}</strong>
      </div>
      <div className="vdr-vital">
        <span>BP</span>
        <strong>{vital(report.vitals?.bp)}</strong>
      </div>
      <div className="vdr-vital">
        <span>Respiratory Rate</span>
        <strong>{vital(report.vitals?.respiratoryRate)}</strong>
      </div>
    </div>

    <div className="vdr-notes">
      <p><strong>Nurse Notes:</strong> {report.nurseNotes}</p>
      <p><strong>Treatments:</strong> {report.treatmentsAdministeredText}</p>
      <p><strong>Medicines:</strong> {report.medicineConsumptionText}</p>
    </div>
  </>
);

const ViewDailyReports = () => {
  const location = useLocation();
  const token = localStorage.getItem('jwt');
  const { ipdAdmissionId } = location.state || {};

  const theme = useTheme();
  // Phones get a full-screen dialog; tablets/desktop keep the centred one
  const isPhone = useMediaQuery(theme.breakpoints.down('sm'));

  const [patientsWithReports, setPatientsWithReports] = useState([]);
  const [singleAdmissionReports, setSingleAdmissionReports] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const [menuPatient, setMenuPatient] = useState(null);
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const handleOpenDialog = (patient) => {
    setSelectedPatient(patient);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedPatient(null);
  };

  useEffect(() => {
    const fetchSingleAdmissionReports = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/ipd/reports/${ipdAdmissionId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSingleAdmissionReports(res.data.reports || []);
      } catch (err) {
        toast.error('Failed to load report');
      }
    };

    const fetchAllReports = async () => {
      try {
        const patientRes = await axios.get(`${BASE_URL}/api/receptionist/patients`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const allPatients = patientRes.data.patients || [];
        const admittedPatientsWithReports = [];

        for (const patient of allPatients) {
          const ipdRes = await axios.get(`${BASE_URL}/api/ipd/admissions/${patient._id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          const admittedAdmissions = (ipdRes.data.admissions || []).filter(adm => adm.status === 'Admitted');

          const enrichedAdmissions = [];

          for (const admission of admittedAdmissions) {
            const reportRes = await axios.get(`${BASE_URL}/api/ipd/reports/${admission._id}`, {
              headers: { Authorization: `Bearer ${token}` },
            });

            enrichedAdmissions.push({
              ...admission,
              reports: reportRes.data.reports || [],
            });
          }

          if (enrichedAdmissions.length > 0) {
            admittedPatientsWithReports.push({
              patient,
              admissions: enrichedAdmissions,
            });
          }
        }

        setPatientsWithReports(admittedPatientsWithReports);
      } catch (err) {
        toast.error('Failed to load daily reports');
      }
    };

    if (ipdAdmissionId) {
      fetchSingleAdmissionReports();
    } else {
      fetchAllReports();
    }
  }, [ipdAdmissionId, token]);

  return (
    <div className="vdr-page">
      <ToastContainer />

      <div className="vdr-header">
        <div className="vdr-header-icon" aria-hidden="true">
          <EventNoteRoundedIcon />
        </div>
        <div className="vdr-header-text">
          <h2>
            {ipdAdmissionId ? 'Daily Reports for Admission' : 'All Daily Reports for Admitted Patients'}
          </h2>
          <p>Vitals, notes, treatments and medicines recorded by the nursing team</p>
        </div>
      </div>

      {ipdAdmissionId ? (
        singleAdmissionReports.length === 0 ? (
          <div className="vdr-empty">
            <EventNoteRoundedIcon aria-hidden="true" />
            <p>No reports found.</p>
          </div>
        ) : (
          singleAdmissionReports.map((report, index) => (
            <article key={report._id} className="vdr-report-card">
              <div className="vdr-report-head">
                <h3>Report #{singleAdmissionReports.length - index}</h3>
                <span className="vdr-date">{formatDateTime(report.reportDateTime)}</span>
              </div>
              <ReportDetails report={report} />
            </article>
          ))
        )
      ) : (
        patientsWithReports.length === 0 ? (
          <div className="vdr-empty">
            <EventNoteRoundedIcon aria-hidden="true" />
            <p>No admitted patients with reports found.</p>
          </div>
        ) : (
          <>
            {patientsWithReports.map(({ patient, admissions }) => (
              <div key={patient._id} className="vdr-patient-row">
                <div className="vdr-patient">
                  <span className="vdr-patient-avatar" aria-hidden="true">
                    <AccountCircleRoundedIcon />
                  </span>
                  <h3 className="vdr-patient-name">{patient.fullName}</h3>
                </div>

                <IconButton
                  className="vdr-icon-btn"
                  aria-label={`More actions for ${patient.fullName}`}
                  aria-haspopup="menu"
                  onClick={(event) => {
                    setAnchorEl(event.currentTarget);
                    setMenuPatient({ patient, admissions });
                  }}
                >
                  <MoreVertIcon />
                </IconButton>
              </div>
            ))}

            {/* One shared menu instead of one per row (fewer DOM nodes, same behaviour) */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              PaperProps={{ className: 'vdr-menu' }}
            >
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  if (menuPatient) handleOpenDialog(menuPatient);
                }}
              >
                View All Reports
              </MenuItem>
            </Menu>
          </>
        )
      )}

      {/* Dialog for all reports of selected patient */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        fullScreen={isPhone}
        scroll="paper"
        className="vdr-dialog"
        PaperProps={{ className: 'vdr-dialog-paper' }}
      >
        <DialogTitle className="vdr-dialog-title">
          <span className="vdr-dialog-title-text">
            All Reports for {selectedPatient?.patient?.fullName}
          </span>
          <IconButton
            className="vdr-icon-btn"
            onClick={handleCloseDialog}
            aria-label="Close"
          >
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers className="vdr-dialog-content">
          {selectedPatient?.admissions?.map(adm => (
            <section key={adm._id} className="vdr-admission">
              <h3 className="vdr-admission-title">
                Admission — Ward: {adm.wardId?.name}, Bed: {adm.bedNumber}
              </h3>
              {adm.reports.length === 0 ? (
                <p className="vdr-muted">No reports yet for this admission.</p>
              ) : (
                adm.reports.map((report, idx) => (
                  <article key={report._id} className="vdr-dialog-report">
                    <div className="vdr-report-head">
                      <h4>Report {adm.reports.length - idx}</h4>
                      <span className="vdr-date">{formatDateTime(report.reportDateTime)}</span>
                    </div>
                    <ReportDetails report={report} />
                  </article>
                ))
              )}
            </section>
          ))}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ViewDailyReports;