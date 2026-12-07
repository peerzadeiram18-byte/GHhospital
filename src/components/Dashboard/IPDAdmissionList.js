// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';
// // import { useParams, useNavigate,useLocation } from 'react-router-dom';
// // import { ToastContainer, toast } from 'react-toastify';

// // const IPDAdmissionList = () => {
// //   const { patientId } = useParams();
  
// //   const navigate = useNavigate();
// //   const token = localStorage.getItem('jwt');
// // const location = useLocation();
// // const [patientName, setPatientName] = useState(location.state?.patientName || '');

// //   const [admissions, setAdmissions] = useState([]);
// //   const BASE_URL = process.env.REACT_APP_BASE_URL;

// //   useEffect(() => {
// //     if (!patientId) return;

// //     async function fetchAdmissions() {
// //       try {
// //         const res = await axios.get(
// //           `${BASE_URL}/api/ipd/admissions/${patientId}`,
// //           { headers: { Authorization: `Bearer ${token}` } }
// //         );

// //         console.log("Fetching admissions for:", patientId);
// //         setAdmissions(res.data.admissions || []);
// //       } catch (err) {
// //         console.error(err);
// //         toast.error('Failed to load IPD admissions');
// //       }
// //     }

// //     fetchAdmissions();
// //   }, [patientId, token]);

// //   const handleCreateProcedure = (admissionId) => {
// //     navigate(`/receptionist-dashboard/ProcedureForm`, { state: { patientId, ipdAdmissionId: admissionId } });
// //   };

// //   return (
// //   <div style={{ maxWidth: 800, margin: '2rem auto' }}>
// //     <ToastContainer position="top-right" autoClose={3000} />
// //     <h2>IPD Admissions for Patient</h2>
// // {patientName && (
// //   <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
// //     👤 Patient: {patientName}
// //   </p>
// // )}
    
// //     {admissions.length === 0 ? (
// //       <p>No admissions found for this patient.</p>
// //     ) : (
// //       admissions.map((adm) => (
// //         <div
// //           key={adm._id}
// //           style={{
// //             border: '1px solid #ccc',
// //             padding: '1rem',
// //             borderRadius: '8px',
// //             marginBottom: '1rem',
// //           }}
// //         >
// //       <p>
// //             <strong>Ward:</strong> {adm.wardId.name} | <strong>Bed:</strong> {adm.bedNumber} |{' '}
// //             <strong>Status:</strong> {adm.status}
// //           </p>

// //           {/* ✅ Only show button if status is NOT discharged */}
// //           {adm.status !== 'Discharged' && (
// //             <button
// //               onClick={() => handleCreateProcedure(adm._id)}
// //               style={{
// //                 padding: '8px 16px',
// //                 background: '#007bff',
// //                 color: '#fff',
// //                 border: 'none',
// //                 borderRadius: '4px',
// //               }}
// //             >
// //               Create Procedure
// //             </button>
// //           )}
// //         </div>
// //       ))
// //     )}
// //   </div>
// // );

// // };

// // export default IPDAdmissionList;


// import React, { useCallback, useEffect, useMemo, useState } from 'react';
// import axios from 'axios';
// import { useParams, useNavigate, useLocation } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify';

// const STATUS_COLORS = {
//   Admitted: '#16a34a',
//   Discharged: '#6b7280',
//   Transferred: '#ea580c',
// };

// const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-IN') : '—');

// const IPDAdmissionList = () => {
//   // URL me patientId ho (admission form ke baad) to us patient ko highlight karte hain
//   const { patientId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const token = localStorage.getItem('jwt');
//   const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const justAdmittedName = location.state?.patientName || '';

//   const [admissions, setAdmissions] = useState([]);
//   const [status, setStatus] = useState('Admitted');
//   const [search, setSearch] = useState('');
//   const [loading, setLoading] = useState(false);

//   const fetchAdmissions = useCallback(async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${BASE_URL}/api/ipd/admissions`, {
//         params: { status },
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setAdmissions(res.data.admissions || []);
//     } catch (err) {
//       console.error(err);
//       toast.error('Failed to load IPD admissions');
//     } finally {
//       setLoading(false);
//     }
//   }, [BASE_URL, token, status]);

//   useEffect(() => {
//     fetchAdmissions();
//   }, [fetchAdmissions]);

//   // 🔍 search + highlight wala patient sabse upar
//   const visible = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const list = admissions.filter((adm) => {
//       if (!q) return true;
//       const text = [
//         adm.patientId?.fullName,
//         adm.patientId?.patientId,
//         adm.patientId?.contactNumber,
//         adm.wardId?.name,
//         adm.bedNumber,
//         adm.admittingDoctorId?.userId?.name,
//       ]
//         .filter(Boolean)
//         .join(' ')
//         .toLowerCase();
//       return text.includes(q);
//     });

//     if (patientId) {
//       list.sort(
//         (a, b) =>
//           Number(String(b.patientId?._id) === patientId) -
//           Number(String(a.patientId?._id) === patientId)
//       );
//     }
//     return list;
//   }, [admissions, search, patientId]);

//   const handleCreateProcedure = (adm) => {
//     navigate(`/receptionist-dashboard/ProcedureForm`, {
//       state: { patientId: adm.patientId?._id, ipdAdmissionId: adm._id },
//     });
//   };

//   return (
//     <div style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem' }}>
//       <ToastContainer position="top-right" autoClose={3000} />

//       <h2>IPD Patients</h2>

//       {patientId && justAdmittedName && (
//         <p style={{ fontWeight: 'bold', fontSize: '1.05rem' }}>
//           ✅ Just admitted: {justAdmittedName}
//         </p>
//       )}

//       {/* FILTERS */}
//       <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
//         <input
//           placeholder="Search patient, ward, bed, doctor..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           style={{ flex: 1, minWidth: 220, padding: '8px 10px', border: '1px solid #ccc', borderRadius: 4 }}
//         />
//         <select
//           value={status}
//           onChange={(e) => setStatus(e.target.value)}
//           style={{ padding: '8px 10px', border: '1px solid #ccc', borderRadius: 4 }}
//         >
//           <option value="Admitted">Admitted</option>
//           <option value="Discharged">Discharged</option>
//           <option value="Transferred">Transferred</option>
//           <option value="all">All</option>
//         </select>
//         <button
//           onClick={fetchAdmissions}
//           disabled={loading}
//           style={{ padding: '8px 16px', background: '#6b7280', color: '#fff', border: 'none', borderRadius: 4 }}
//         >
//           {loading ? 'Loading...' : 'Refresh'}
//         </button>
//       </div>

//       <p style={{ color: '#6b7280' }}>Total: {visible.length}</p>

//       {/* LIST */}
//       {!loading && visible.length === 0 ? (
//         <p>No IPD admissions found.</p>
//       ) : (
//         visible.map((adm) => {
//           const isJustAdmitted = patientId && String(adm.patientId?._id) === patientId;
//           return (
//             <div
//               key={adm._id}
//               style={{
//                 border: isJustAdmitted ? '2px solid #16a34a' : '1px solid #ccc',
//                 padding: '1rem',
//                 borderRadius: '8px',
//                 marginBottom: '1rem',
//               }}
//             >
//               <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
//                 <div>
//                   <strong style={{ fontSize: '1.05rem' }}>
//                     👤 {adm.patientId?.fullName || 'Unknown patient'}
//                   </strong>
//                   {adm.patientId?.patientId && (
//                     <span style={{ color: '#6b7280' }}> ({adm.patientId.patientId})</span>
//                   )}
//                   {(adm.patientId?.age || adm.patientId?.gender) && (
//                     <span style={{ color: '#6b7280' }}>
//                       {' '}• {adm.patientId?.age || ''} {adm.patientId?.gender || ''}
//                     </span>
//                   )}
//                   {isJustAdmitted && (
//                     <span style={{ marginLeft: 8, color: '#16a34a', fontWeight: 'bold' }}>Just admitted</span>
//                   )}
//                 </div>

//                 <span
//                   style={{
//                     background: STATUS_COLORS[adm.status] || '#475569',
//                     color: '#fff',
//                     padding: '2px 10px',
//                     borderRadius: 999,
//                     fontSize: 13,
//                     height: 'fit-content',
//                   }}
//                 >
//                   {adm.status}
//                 </span>
//               </div>

//               <p style={{ margin: '8px 0' }}>
//                 <strong>Ward:</strong> {adm.wardId?.name || '—'} | <strong>Bed:</strong> {adm.bedNumber} |{' '}
//                 <strong>Room:</strong> {adm.roomCategoryId?.name || '—'}
//               </p>
//               <p style={{ margin: '8px 0' }}>
//                 <strong>Doctor:</strong> {adm.admittingDoctorId?.userId?.name || '—'} |{' '}
//                 <strong>Admitted:</strong> {fmtDate(adm.admissionDate)} |{' '}
//                 <strong>Expected discharge:</strong> {fmtDate(adm.expectedDischargeDate)}
//               </p>

//               {/* ✅ Only show button if status is NOT discharged */}
//               {adm.status !== 'Discharged' && (
//                 <button
//                   onClick={() => handleCreateProcedure(adm)}
//                   style={{
//                     padding: '8px 16px',
//                     background: '#007bff',
//                     color: '#fff',
//                     border: 'none',
//                     borderRadius: '4px',
//                   }}
//                 >
//                   Create Procedure
//                 </button>
//               )}
//             </div>
//           );
//         })
//       )}
//     </div>
//   );
// };

// export default IPDAdmissionList;
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import './IPDAdmissionList.css';

const STATUS_COLORS = {
  Admitted: '#16a34a',
  Discharged: '#6b7280',
  Transferred: '#ea580c',
};

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-IN') : '—');

const IPDAdmissionList = () => {
  // URL me patientId ho (admission form ke baad) to us patient ko highlight karte hain
  const { patientId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('jwt');
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const justAdmittedName = location.state?.patientName || '';
  const [patientName] = useState(location.state?.patientName || '');

  const [admissions, setAdmissions] = useState([]);
  const [status, setStatus] = useState('Admitted');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchAdmissions = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/api/ipd/admissions`, {
        params: { status },
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log('Fetching IPD admissions, status:', status);
      setAdmissions(res.data.admissions || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load IPD admissions');
    } finally {
      setLoading(false);
    }
  }, [BASE_URL, token, status]);

  useEffect(() => {
    fetchAdmissions();
  }, [fetchAdmissions]);

  // 🔍 search + highlight wala patient sabse upar
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = admissions.filter((adm) => {
      if (!q) return true;
      const text = [
        adm.patientId?.fullName,
        adm.patientId?.patientId,
        adm.patientId?.contactNumber,
        adm.wardId?.name,
        adm.bedNumber,
        adm.admittingDoctorId?.userId?.name,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });

    if (patientId) {
      list.sort(
        (a, b) =>
          Number(String(b.patientId?._id) === patientId) -
          Number(String(a.patientId?._id) === patientId)
      );
    }
    return list;
  }, [admissions, search, patientId]);

  const handleCreateProcedure = (adm) => {
    navigate(`/receptionist-dashboard/ProcedureForm`, {
      state: {
        patientId: adm.patientId?._id || patientId,
        ipdAdmissionId: adm._id,
      },
    });
  };

  return (
    <div className="ipdl-page">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="ipdl-card">
        <div className="ipdl-header">
          <h2 className="ipdl-title">IPD Patients</h2>

          {patientName && (
            <p className="ipdl-patient">👤 Patient: {patientName}</p>
          )}

          {patientId && justAdmittedName && (
            <p style={{ fontWeight: 'bold', fontSize: '1.05rem' }}>
              ✅ Just admitted: {justAdmittedName}
            </p>
          )}
        </div>

        <div className="ipdl-body">
          {/* FILTERS */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
            <input
              placeholder="Search patient, ward, bed, doctor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1, minWidth: 220, padding: '8px 10px', border: '1px solid #ccc', borderRadius: 4 }}
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{ padding: '8px 10px', border: '1px solid #ccc', borderRadius: 4 }}
            >
              <option value="Admitted">Admitted</option>
              <option value="Discharged">Discharged</option>
              <option value="Transferred">Transferred</option>
              <option value="all">All</option>
            </select>
            <button
              type="button"
              onClick={fetchAdmissions}
              disabled={loading}
              style={{ padding: '8px 16px', background: '#6b7280', color: '#fff', border: 'none', borderRadius: 4 }}
            >
              {loading ? 'Loading...' : 'Refresh'}
            </button>
          </div>

          <p style={{ color: '#6b7280' }}>Total: {visible.length}</p>

          {/* LIST */}
          {loading ? (
            <p className="ipdl-empty" role="status">Loading admissions...</p>
          ) : visible.length === 0 ? (
            <p className="ipdl-empty">No IPD admissions found.</p>
          ) : (
            <ul className="ipdl-list">
              {visible.map((adm) => {
                const isJustAdmitted =
                  patientId && String(adm.patientId?._id) === patientId;

                return (
                  <li
                    key={adm._id}
                    className="ipdl-item"
                    style={isJustAdmitted ? { border: '2px solid #16a34a' } : undefined}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                      <div>
                        <strong style={{ fontSize: '1.05rem' }}>
                          👤 {adm.patientId?.fullName || 'Unknown patient'}
                        </strong>
                        {adm.patientId?.patientId && (
                          <span style={{ color: '#6b7280' }}> ({adm.patientId.patientId})</span>
                        )}
                        {(adm.patientId?.age || adm.patientId?.gender) && (
                          <span style={{ color: '#6b7280' }}>
                            {' '}• {adm.patientId?.age || ''} {adm.patientId?.gender || ''}
                          </span>
                        )}
                        {isJustAdmitted && (
                          <span style={{ marginLeft: 8, color: '#16a34a', fontWeight: 'bold' }}>
                            Just admitted
                          </span>
                        )}
                      </div>

                      <span
                        className="ipdl-status"
                        data-status={adm.status}
                        style={{
                          background: STATUS_COLORS[adm.status] || '#475569',
                          color: '#fff',
                          padding: '2px 10px',
                          borderRadius: 999,
                          fontSize: 13,
                          height: 'fit-content',
                        }}
                      >
                        {adm.status}
                      </span>
                    </div>

                    <dl className="ipdl-details">
                      <div className="ipdl-detail">
                        <dt>Ward</dt>
                        <dd>{adm.wardId?.name || '—'}</dd>
                      </div>
                      <div className="ipdl-detail">
                        <dt>Bed</dt>
                        <dd>{adm.bedNumber}</dd>
                      </div>
                      <div className="ipdl-detail">
                        <dt>Room</dt>
                        <dd>{adm.roomCategoryId?.name || '—'}</dd>
                      </div>
                      <div className="ipdl-detail">
                        <dt>Doctor</dt>
                        <dd>{adm.admittingDoctorId?.userId?.name || '—'}</dd>
                      </div>
                      <div className="ipdl-detail">
                        <dt>Admitted</dt>
                        <dd>{fmtDate(adm.admissionDate)}</dd>
                      </div>
                      <div className="ipdl-detail">
                        <dt>Expected discharge</dt>
                        <dd>{fmtDate(adm.expectedDischargeDate)}</dd>
                      </div>
                    </dl>

                    {/* ✅ Only show button if status is NOT discharged */}
                    {adm.status !== 'Discharged' && (
                      <button
                        type="button"
                        className="ipdl-button"
                        onClick={() => handleCreateProcedure(adm)}
                      >
                        Create Procedure
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default IPDAdmissionList;