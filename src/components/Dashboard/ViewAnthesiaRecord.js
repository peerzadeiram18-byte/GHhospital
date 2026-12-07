// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//   Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
//   Paper, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import "./ViewAnesthesiaRecord.css";

// const ViewAnesthesiaRecord = () => {
//   const [records, setRecords] = useState([]);
//   const [filteredRecords, setFilteredRecords] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   // ✅ FETCH ONLY ANESTHESIA RECORDS (NO PROCEDURE LINK)
//   const fetchAllAnesthesiaRecords = async () => {
//     const token = localStorage.getItem('jwt');

//     try {
//       const res = await axios.get(
//         `${BASE_URL}/api/procedures/anesthesia-records`,
//         {
//           headers: { Authorization: `Bearer ${token}` }
//         }
//       );

//       console.log("API DATA:", res.data.records); // debug

//       setRecords(res.data.records || []);
//       setFilteredRecords(res.data.records || []);

//     } catch (error) {
//       console.error(error);
//       toast.error('Failed to fetch records');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAllAnesthesiaRecords();
//   }, []);

//   // ✅ SEARCH FILTER
//   useEffect(() => {
//     const lower = searchTerm.toLowerCase();

//     const filtered = records.filter(record =>
//       record?.patientId?.fullName?.toLowerCase().includes(lower)
//     );

//     setFilteredRecords(filtered);
//   }, [searchTerm, records]);

//   const handleOpenDialog = (record) => {
//     setSelectedRecord(record);
//     setDialogOpen(true);
//   };

//   const handleCloseDialog = () => {
//     setDialogOpen(false);
//     setSelectedRecord(null);
//   };

//   if (loading) {
//     return <div style={styles.centerText}>Loading...</div>;
//   }


//   return (
//   <div className="anesthesia-record-page">
//     <div className="anesthesia-record-card">

//       <div className="record-header">
//         <h2>💉 Anesthesia Records</h2>
//         <p>View and manage anesthesia records</p>
//       </div>

//       <div className="search-section">
//         <input
//           type="text"
//           placeholder="🔍 Search by patient name..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="record-search"
//         />
//       </div>

//       {filteredRecords.length === 0 ? (
//         <div className="empty-state">
//           No records found.
//         </div>
//       ) : (
//         <TableContainer component={Paper} className="record-table-container">
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>
//                   <strong>Patient Name</strong>
//                 </TableCell>

//                 <TableCell>
//                   <strong>Procedure Type</strong>
//                 </TableCell>

//                 <TableCell align="center">
//                   <strong>Details</strong>
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredRecords.map((record) => (
//                 <TableRow
//                   key={record._id}
//                   hover
//                 >
//                   <TableCell>
//                     {record.patientId?.fullName || "Unknown"}
//                   </TableCell>

//                   <TableCell>
//                     {record.procedureType || "N/A"}
//                   </TableCell>

//                   <TableCell align="center">
//                     <IconButton
//                       className="details-btn"
//                       onClick={() =>
//                         handleOpenDialog(record)
//                       }
//                     >
//                       <ExpandMoreIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}

//       <Dialog
//         open={dialogOpen}
//         onClose={handleCloseDialog}
//         maxWidth="md"
//         fullWidth
//       >
//         <DialogTitle className="dialog-title">
//           📝 Anesthesia Record Details
//         </DialogTitle>

//         <DialogContent dividers>
//           {selectedRecord && (
//             <div className="record-details-grid">

//               <div className="detail-box">
//                 <span>👤 Patient</span>
//                 <strong>
//                   {selectedRecord.patientId?.fullName ||
//                     "Unknown"}
//                 </strong>
//               </div>

//               <div className="detail-box">
//                 <span>🏥 Procedure Type</span>
//                 <strong>
//                   {selectedRecord.procedureType ||
//                     "N/A"}
//                 </strong>
//               </div>

//               <div className="detail-box">
//                 <span>👨‍⚕️ Anesthetist</span>
//                 <strong>
//                   {selectedRecord.anestheticId?.userId
//                     ?.name || "N/A"}
//                 </strong>
//               </div>

//               <div className="detail-box">
//                 <span>💉 Anesthesia</span>
//                 <strong>
//                   {selectedRecord.anesthesiaName ||
//                     "N/A"}{" "}
//                   (
//                   {selectedRecord.anesthesiaType ||
//                     "N/A"}
//                   )
//                 </strong>
//               </div>

//               <div className="detail-box">
//                 <span>⏱️ Induce Time</span>
//                 <strong>
//                   {selectedRecord.induceTime
//                     ? new Date(
//                         selectedRecord.induceTime
//                       ).toLocaleString()
//                     : "N/A"}
//                 </strong>
//               </div>

//               <div className="detail-box">
//                 <span>✅ End Time</span>
//                 <strong>
//                   {selectedRecord.endTime
//                     ? new Date(
//                         selectedRecord.endTime
//                       ).toLocaleString()
//                     : "N/A"}
//                 </strong>
//               </div>

//               <div className="detail-box full-width">
//                 <span>💊 Medicines Used</span>
//                 <strong>
//                   {selectedRecord.medicinesUsedText ||
//                     "N/A"}
//                 </strong>
//               </div>

//             </div>
//           )}
//         </DialogContent>

//         <DialogActions>
//           <Button
//             variant="contained"
//             onClick={handleCloseDialog}
//             className="close-btn"
//           >
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//       <ToastContainer />
//     </div>
//   </div>
// );


//   // return (
//   //   <div style={styles.container}>
//   //     <h2 style={styles.heading}>Anesthesia Records</h2>

//   //     {/* 🔍 Search */}
//   //     <input
//   //       type="text"
//   //       placeholder="Search by patient name..."
//   //       value={searchTerm}
//   //       onChange={e => setSearchTerm(e.target.value)}
//   //       style={styles.searchInput}
//   //     />

//   //     {filteredRecords.length === 0 ? (
//   //       <div style={styles.centerText}>No records found.</div>
//   //     ) : (
//   //       <TableContainer component={Paper}>
//   //         <Table>
//   //           <TableHead>
//   //             <TableRow>
//   //               <TableCell><strong>👤 Patient Name</strong></TableCell>
//   //               <TableCell><strong>Procedure Type</strong></TableCell>
//   //               <TableCell><strong>Details</strong></TableCell>
//   //             </TableRow>
//   //           </TableHead>

//   //           <TableBody>
//   //             {filteredRecords.map((record) => (
//   //               <TableRow key={record._id}>
//   //                 <TableCell>
//   //                   {record.patientId?.fullName || 'Unknown'}
//   //                 </TableCell>

//   //                 <TableCell>
//   //                   {record.procedureType || 'N/A'}
//   //                 </TableCell>

//   //                 <TableCell>
//   //                   <IconButton onClick={() => handleOpenDialog(record)}>
//   //                     <ExpandMoreIcon />
//   //                   </IconButton>
//   //                 </TableCell>
//   //               </TableRow>
//   //             ))}
//   //           </TableBody>

//   //         </Table>
//   //       </TableContainer>
//   //     )}

//   //     {/* ✅ DETAILS DIALOG */}
//   //     <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
//   //       <DialogTitle>📝 Anesthesia Record Details</DialogTitle>

//   //       <DialogContent dividers>
//   //         {selectedRecord && (
//   //           <>
//   //             <p>
//   //               <strong>👤 Patient:</strong>{" "}
//   //               {selectedRecord.patientId?.fullName || 'Unknown'}
//   //             </p>

//   //             <p>
//   //               <strong>🏥 Procedure Type:</strong>{" "}
//   //               {selectedRecord.procedureType || 'N/A'}
//   //             </p>

//   //             <p>
//   //               <strong>👨‍⚕️ Anesthetist:</strong>{" "}
//   //               {selectedRecord.anestheticId?.userId?.name || 'N/A'}
//   //             </p>

//   //             <p>
//   //               <strong>💉 Anesthesia:</strong>{" "}
//   //               {selectedRecord.anesthesiaName || 'N/A'} (
//   //               {selectedRecord.anesthesiaType || 'N/A'})
//   //             </p>

//   //             <p>
//   //               <strong>⏱️ Induce Time:</strong>{" "}
//   //               {selectedRecord.induceTime
//   //                 ? new Date(selectedRecord.induceTime).toLocaleString()
//   //                 : 'N/A'}
//   //             </p>

//   //             <p>
//   //               <strong>✅ End Time:</strong>{" "}
//   //               {selectedRecord.endTime
//   //                 ? new Date(selectedRecord.endTime).toLocaleString()
//   //                 : 'N/A'}
//   //             </p>

//   //             <p>
//   //               <strong>💊 Medicines Used:</strong>{" "}
//   //               {selectedRecord.medicinesUsedText || 'N/A'}
//   //             </p>
//   //           </>
//   //         )}
//   //       </DialogContent>

//   //       <DialogActions>
//   //         <Button onClick={handleCloseDialog} variant="contained">
//   //           Close
//   //         </Button>
//   //       </DialogActions>
//   //     </Dialog>

//   //     <ToastContainer />
//   //   </div>
//   // );
// };

// export default ViewAnesthesiaRecord;

// // 🎨 STYLES
// const styles = {
//   container: {
//     maxWidth: '900px',
//     margin: '2rem auto',
//     padding: '1rem',
//     fontFamily: 'Segoe UI, sans-serif'
//   },
//   heading: {
//     textAlign: 'center',
//     marginBottom: '1rem',
//     color: '#003366'
//   },
//   searchInput: {
//     width: '100%',
//     padding: '10px',
//     fontSize: '15px',
//     borderRadius: '6px',
//     border: '1px solid #ccc',
//     marginBottom: '1.5rem'
//   },
//   centerText: {
//     textAlign: 'center',
//     marginTop: '2rem',
//     fontSize: '16px',
//     color: '#555'
//   }
// };
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './ViewAntesiaRecord.css';

const ViewAnesthesiaRecord = () => {
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const BASE_URL = process.env.REACT_APP_BASE_URL;

  // ✅ FETCH ONLY ANESTHESIA RECORDS (NO PROCEDURE LINK)
  const fetchAllAnesthesiaRecords = async () => {
    const token = localStorage.getItem('jwt');

    try {
      const res = await axios.get(
        `${BASE_URL}/api/procedures/anesthesia-records`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      console.log("API DATA:", res.data.records); // debug

      setRecords(res.data.records || []);
      setFilteredRecords(res.data.records || []);

    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAnesthesiaRecords();
  }, []);

  // ✅ SEARCH FILTER
  useEffect(() => {
    const lower = searchTerm.toLowerCase();

    const filtered = records.filter(record =>
      record?.patientId?.fullName?.toLowerCase().includes(lower)
    );

    setFilteredRecords(filtered);
  }, [searchTerm, records]);

  const handleOpenDialog = (record) => {
    setSelectedRecord(record);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedRecord(null);
  };

  if (loading) {
    return <div className="vr-page"><div className="vr-center-text">Loading...</div></div>;
  }

  return (
    <div className="vr-page">
      <div className="vr-header">
        <div>
          <h2 className="vr-title">Anesthesia Records</h2>
          <p className="vr-subtitle">Search records and open a row to see the full details</p>
        </div>
        <span className="vr-count">{filteredRecords.length} records</span>
      </div>

      {/* 🔍 Search */}
      <input
        type="text"
        className="vr-search"
        placeholder="Search by patient name..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      {filteredRecords.length === 0 ? (
        <div className="vr-center-text vr-empty-card">No records found.</div>
      ) : (
        <TableContainer component={Paper} className="vr-card" elevation={0}>
          <Table className="vr-table">
            <TableHead>
              <TableRow>
                <TableCell className="vr-th"><strong>👤 Patient Name</strong></TableCell>
                <TableCell className="vr-th"><strong>Procedure Type</strong></TableCell>
                <TableCell className="vr-th vr-th-action"><strong>Details</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record._id} className="vr-row">
                  <TableCell className="vr-td vr-patient">
                    {record.patientId?.fullName || 'Unknown'}
                  </TableCell>

                  <TableCell className="vr-td">
                    {record.procedureType || 'N/A'}
                  </TableCell>

                  <TableCell className="vr-td vr-td-action">
                    <IconButton
                      className="vr-expand-btn"
                      onClick={() => handleOpenDialog(record)}
                      aria-label="View record details"
                      title="View details"
                    >
                      <ExpandMoreIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </TableContainer>
      )}

      {/* ✅ DETAILS DIALOG */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{ className: 'vr-dialog-paper' }}
      >
        <DialogTitle className="vr-dialog-title">📝 Anesthesia Record Details</DialogTitle>

        <DialogContent dividers className="vr-dialog-content">
          {selectedRecord && (
            <>
              <p className="vr-detail">
                <strong>👤 Patient:</strong>{" "}
                {selectedRecord.patientId?.fullName || 'Unknown'}
              </p>

              <p className="vr-detail">
                <strong>🏥 Procedure Type:</strong>{" "}
                {selectedRecord.procedureType || 'N/A'}
              </p>

              <p className="vr-detail">
                <strong>👨‍⚕️ Anesthetist:</strong>{" "}
                {selectedRecord.anestheticId?.userId?.name || 'N/A'}
              </p>

              <p className="vr-detail">
                <strong>💉 Anesthesia:</strong>{" "}
                {selectedRecord.anesthesiaName || 'N/A'} (
                {selectedRecord.anesthesiaType || 'N/A'})
              </p>

              <p className="vr-detail">
                <strong>⏱️ Induce Time:</strong>{" "}
                {selectedRecord.induceTime
                  ? new Date(selectedRecord.induceTime).toLocaleString()
                  : 'N/A'}
              </p>

              <p className="vr-detail">
                <strong>✅ End Time:</strong>{" "}
                {selectedRecord.endTime
                  ? new Date(selectedRecord.endTime).toLocaleString()
                  : 'N/A'}
              </p>

              <p className="vr-detail">
                <strong>💊 Medicines Used:</strong>{" "}
                {selectedRecord.medicinesUsedText || 'N/A'}
              </p>
            </>
          )}
        </DialogContent>

        <DialogActions className="vr-dialog-actions">
          <Button
            onClick={handleCloseDialog}
            variant="contained"
            className="vr-btn-close"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </div>
  );
};

export default ViewAnesthesiaRecord;