import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { dailyReports, monthlyReports, yearlyReports } from './data/qaData';

const QaHub = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { category } = useParams();
    const currentCategory = category || 'daily';

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);

    // 1st Declaration (Corrected object mapping)
    const qaReports = {
        daily: dailyReports,
        monthly: monthlyReports,
        yearly: yearlyReports
    };

    const currentReports = qaReports[currentCategory] || [];

    // URL path auto-redirect handler
    useEffect(() => {
        if (location.pathname === '/qa-hub' || location.pathname === '/qa-hub/') {
            navigate('/qa-hub/daily', { replace: true });
        }
    }, [location, navigate]);

    const handleCardClick = (report) => {
        setSelectedCard(report);
        setModalOpen(true);
    };

    const handleFillData = () => {
        if (selectedCard?.fillRoute) {
            // 🔥 YAHAN FIX KIYA HAI: Ensure slash is always correct
            const routePath = selectedCard.fillRoute.startsWith('/')
                ? selectedCard.fillRoute.substring(1)
                : selectedCard.fillRoute;

            navigate(`/qa-hub/${currentCategory}/${routePath}`, {
                state: { fromCategory: currentCategory }
            });
        } else {
            alert(`The "${selectedCard?.title}" form is currently unavailable. Please check back later.`);
        }
        setModalOpen(false);
    };

    const handlePrintData = () => {
        if (selectedCard?.printKey) {
            // 🔥 YAHAN FIX KIYA HAI
            const routePath = selectedCard.printKey.startsWith('/')
                ? selectedCard.printKey.substring(1)
                : selectedCard.printKey;

            navigate(`/qa-hub/${currentCategory}/${routePath}`, {
                state: { fromCategory: currentCategory }
            });
        } else {
            alert(`Printing for "${selectedCard?.title}" is not available at the moment.`);
        }
        setModalOpen(false);
    };

    const handleViewData = () => {
        if (selectedCard?.viewKey) {
            // 🔥 YAHAN FIX KIYA HAI
            const routePath = selectedCard.viewKey.startsWith('/')
                ? selectedCard.viewKey.substring(1)
                : selectedCard.viewKey;

            navigate(`/qa-hub/view/${routePath}`, {
                state: { fromCategory: currentCategory }
            });
        } else {
            alert(`Viewing data for "${selectedCard?.title}" is currently disabled.`);
        }
        setModalOpen(false);
    };

    return (
        <div className="qa-hub-wrapper">
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />

            <style>{`
                .qa-hub-wrapper { min-height: 100vh; background-color: light-dark(#f1f5f9, #0f172a); font-family: 'Inter', sans-serif; color: light-dark(#0f172a, #f8fafc); }
                
                /* NAVBAR CSS */
                .qa-hub-wrapper .nav-bar { position: sticky; top: 0; background: light-dark(#f1f5f9, #0f172a); min-height: 70px; display: flex; justify-content: space-between; align-items: center; padding: 0 2rem; box-shadow: 0 1px 0 light-dark(#cbd5e1, #263750); z-index: 1000; gap: 15px; }
                .qa-hub-wrapper .qa-title { font-weight: 900; color: light-dark(#2563eb, #22d3ee); margin: 0; cursor: pointer; font-size: 1.4rem; display: flex; align-items: center; }
                
                /* Removed max-width restriction completely so container expands full width */
                .qa-hub-wrapper .main-container { padding: 32px 24px; width: 100%; margin: 0 auto; }
                
                /* Card CSS with balanced height and flex layout */
                .qa-hub-wrapper .card-custom { 
                    position: relative; 
                    background: light-dark(#ffffff, #182338); 
                    border: 1px solid light-dark(#cbd5e1, #263750); 
                    border-radius: 10px; 
                    padding: 1.5rem; 
                    cursor: pointer; 
                    transition: all 0.25s ease-in-out; 
                    height: 100%; 
                    display: flex;
                    flex-direction: column;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.18); 
                }
                .qa-hub-wrapper .card-custom:hover { 
                    transform: translateY(-4px); 
                    border-color: light-dark(#2563eb, #22d3ee); 
                    box-shadow: 0 12px 24px rgba(34, 211, 238, 0.10); 
                }
                
                .qa-hub-wrapper .card-body-content {
                    flex-grow: 1;
                    display: flex;
                    flex-direction: column;
                }
                     .qa-hub-wrapper .hub-header { 
                    text-align: center; 
                    padding: 40px 20px 24px; 
                }
                .qa-hub-wrapper .hub-header h1 { 
                    font-size: 2.4rem; 
                    font-weight: 900; 
                    color: light-dark(#2563eb, #22d3ee); 
                    margin-bottom: 8px; 
                }
                .qa-hub-wrapper .hub-header p { 
                    color: light-dark(#475569, #94a3b8); 
                    font-size: 1rem; 
                    max-width: 600px; 
                    margin: 0 auto; 
                }


                .qa-hub-wrapper .meta-tag { background: light-dark(#e2e8f0, #202d43); padding: 6px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; color: light-dark(#475569, #94a3b8); display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
                
                /* Professional Badges CSS */
                .qa-hub-wrapper .status-badge { position: absolute; top: 16px; right: 16px; padding: 5px 10px; border-radius: 4px; font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; display: flex; align-items: center; gap: 6px; }
                .qa-hub-wrapper .status-live { background: light-dark(#dcfce7, #0f2f25); color: light-dark(#15803d, #4ade80); border: 1px solid light-dark(#86efac, #166534); }
                .qa-hub-wrapper .status-dev { background: light-dark(#e2e8f0, #202d43); color: light-dark(#475569, #94a3b8); border: 1px solid light-dark(#cbd5e1, #3b4b63); }
                
                /* Icon Animations */
                .qa-hub-wrapper .pulse-icon { animation: qaHubPulseAnim 2s infinite; font-size: 0.8rem; }
                @keyframes qaHubPulseAnim { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
                .qa-hub-wrapper .spin-icon { animation: qaHubSpinAnim 4s linear infinite; font-size: 0.8rem; }
                @keyframes qaHubSpinAnim { 100% { transform: rotate(360deg); } }

                /* MODAL CSS */
                .qa-hub-wrapper .modal-overlay { position: fixed; inset: 0; background: light-dark(rgba(15,23,42,0.55), rgba(2,6,23,0.78)); backdrop-filter: blur(3px); z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 16px; animation: qaHubFadeIn 0.15s ease; }
                @keyframes qaHubFadeIn { from { opacity: 0; } to { opacity: 1; } }
                .qa-hub-wrapper .modal-box { background: light-dark(#ffffff, #182338); border: 1px solid light-dark(#cbd5e1, #263750); border-radius: 12px; padding: 2rem; width: 100%; max-width: 400px; box-shadow: 0 24px 60px rgba(0,0,0,0.35); animation: qaHubSlideUp 0.2s ease; position: relative; }
                @keyframes qaHubSlideUp { from { transform: translateY(24px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                .qa-hub-wrapper .modal-close-btn { position: absolute; top: 14px; right: 16px; background: light-dark(#e2e8f0, #202d43); border: none; border-radius: 4px; width: 32px; height: 32px; font-size: 16px; color: light-dark(#475569, #94a3b8); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.2s; }
                .qa-hub-wrapper .modal-close-btn:hover { background: light-dark(#cbd5e1, #2a3952); }
                .qa-hub-wrapper .modal-action-btn { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 8px; border: 1.5px solid light-dark(#cbd5e1, #263750); background: light-dark(#f8fafc, #111c2f); cursor: pointer; text-align: left; width: 100%; transition: all 0.2s; margin-bottom: 10px; font-family: 'Inter', sans-serif; }
                .qa-hub-wrapper .modal-action-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,0.22); border-color: light-dark(#2563eb, #22d3ee); }
                .qa-hub-wrapper .modal-action-btn:last-child { margin-bottom: 0; }
                .qa-hub-wrapper .modal-btn-icon { width: 42px; height: 42px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0; }

                /* TABS CSS */
                .qa-hub-wrapper .tabs-container { display: flex; gap: 10px; background: light-dark(#ffffff, #182338); padding: 6px; border-radius: 8px; overflow-x: auto; white-space: nowrap; -ms-overflow-style: none; scrollbar-width: none; }
                .qa-hub-wrapper .tabs-container::-webkit-scrollbar { display: none; }
                .qa-hub-wrapper .tab-btn { padding: 8px 20px; border: none; background: transparent; color: light-dark(#475569, #94a3b8); font-weight: 700; font-size: 0.9rem; border-radius: 6px; cursor: pointer; transition: 0.2s; white-space: nowrap; }
                .qa-hub-wrapper .tab-btn.active { background: light-dark(#dbeafe, #22314a); color: light-dark(#2563eb, #22d3ee); box-shadow: 0 2px 4px rgba(0,0,0,0.18); }
                
                @media (max-width: 768px) {
                    .qa-hub-wrapper .nav-bar { flex-direction: column; align-items: flex-start; padding: 1rem; gap: 12px; }
                    .qa-hub-wrapper .qa-title { font-size: 1.25rem; }
                    .qa-hub-wrapper .tabs-container { width: 100%; display: flex; gap: 5px; }
                    .qa-hub-wrapper .tab-btn { flex: 1; text-align: center; padding: 8px 5px; font-size: 0.85rem; } 
                    .qa-hub-wrapper .main-container { padding: 20px 16px; }
                    .qa-hub-wrapper .card-custom h5 { padding-right: 90px !important; }
                }
                
                .qa-hub-wrapper .text-muted { color: var(--app-text-muted) !important; }
            `}</style>

            {/* Navbar */}
            <nav className="nav-bar">
                <h4 className="qa-title" onClick={() => navigate('/dashboard')}>
                    <i className="bi bi-arrow-left-circle  m-2"></i>Back To Dashboard
                </h4>
                <header className="hub-header">
                    <h1>Quality Hub</h1>
                    <p>Quality is not an act, it is a habit.</p>
                </header>

                {/* Tabs */}
                <div className="tabs-container">
                    <button className={`tab-btn ${currentCategory === 'daily' ? 'active' : ''}`} onClick={() => navigate('/qa-hub/daily')}>Daily</button>
                    <button className={`tab-btn ${currentCategory === 'monthly' ? 'active' : ''}`} onClick={() => navigate('/qa-hub/monthly')}>Monthly</button>
                    <button className={`tab-btn ${currentCategory === 'yearly' ? 'active' : ''}`} onClick={() => navigate('/qa-hub/yearly')}>Yearly</button>
                </div>
            </nav>

            {/* Cards Grid */}
            <div className="main-container">
                <div className="row g-4">
                    {currentReports && currentReports.length > 0 ? currentReports.map((r) => (
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xxl-2" key={r.id}>
                            <div className="card-custom" onClick={() => handleCardClick(r)}>
                                <div className={`status-badge ${r.isLive ? 'status-live' : 'status-dev'}`}>
                                    {r.isLive ? (
                                        <><i className="bi bi-broadcast pulse-icon"></i> Live</>
                                    ) : (
                                        <><i className="bi bi-gear-wide-connected spin-icon"></i> Under Dev</>
                                    )}
                                </div>
                                <div style={{ width: '46px', height: '46px', borderRadius: '8px', background: 'light-dark(#eff6ff, #10293a)', color: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '1rem' }}>
                                    <i className={r.icon}></i>
                                </div>
                                <h5 style={{ fontWeight: 800, fontSize: '0.95rem', color: 'light-dark(#0f172a, #f8fafc)', marginBottom: '1rem', paddingRight: '110px', lineHeight: '1.4' }}>{r.title}</h5>
                                <div className="card-body-content justify-content-end">
                                    <div className="meta-tag"><i className="bi bi-file-earmark-text text-muted"></i>Form: <span style={{ color: 'light-dark(#0f172a, #f8fafc)' }}>{r.formNo}</span></div>
                                    {r.resp && <div className="meta-tag mb-0"><i className="bi bi-person-badge text-muted"></i>Resp: <span style={{ color: 'light-dark(#0f172a, #f8fafc)' }}>{r.resp}</span></div>}
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="col-12 text-center py-5 text-muted">
                            <i className="bi bi-inbox fs-1"></i>
                            <h5 className="mt-3">No reports available in {currentCategory} yet.</h5>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            {modalOpen && selectedCard && (
                <div className="modal-overlay" onClick={() => setModalOpen(false)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close-btn" onClick={() => setModalOpen(false)}>
                            <i className="bi bi-x-lg"></i>
                        </button>

                        {/* Card Info */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
                            <div style={{ width: 46, height: 46, borderRadius: 8, background: 'light-dark(#eff6ff, #10293a)', color: selectedCard.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                                <i className={selectedCard.icon}></i>
                            </div>
                            <div>
                                <p style={{ fontWeight: 800, fontSize: '0.95rem', margin: 0, color: 'light-dark(#0f172a, #f8fafc)' }}>{selectedCard.title}</p>
                                <p style={{ fontSize: '0.75rem', color: 'light-dark(#475569, #94a3b8)', margin: 0 }}>Form: {selectedCard.formNo}</p>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid light-dark(#cbd5e1, #263750)', margin: '16px 0' }}></div>
                        <p style={{ fontSize: '0.78rem', color: 'light-dark(#475569, #94a3b8)', fontWeight: 600, marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.06em' }}>What would you like to do?</p>

                        <button className="modal-action-btn" onClick={handleFillData}>
                            <div className="modal-btn-icon" style={{ background: 'light-dark(#e2e8f0, #202d43)', color: 'light-dark(#2563eb, #22d3ee)' }}>
                                <i className="bi bi-pencil-square"></i>
                            </div>
                            <div>
                                <p style={{ fontWeight: 700, fontSize: '0.9rem', margin: 0, color: 'light-dark(#0f172a, #f8fafc)' }}>Fill Data</p>
                                <p style={{ fontSize: '0.75rem', color: 'light-dark(#475569, #94a3b8)', margin: 0 }}>Enter new data into the form</p>
                            </div>
                            <i className="bi bi-chevron-right ms-auto text-muted" style={{ fontSize: '0.85rem' }}></i>
                        </button>

                        <button className="modal-action-btn" onClick={handleViewData}>
                            <div className="modal-btn-icon" style={{ background: 'light-dark(#e2e8f0, #202d43)', color: 'light-dark(#2563eb, #22d3ee)' }}>
                                <i className="bi bi-eye"></i>
                            </div>
                            <div>
                                <p style={{ fontWeight: 700, fontSize: '0.9rem', margin: 0, color: 'light-dark(#0f172a, #f8fafc)' }}>View Data</p>
                                <p style={{ fontSize: '0.75rem', color: 'light-dark(#475569, #94a3b8)', margin: 0 }}>View saved records from the database</p>
                            </div>
                            <i className="bi bi-chevron-right ms-auto text-muted" style={{ fontSize: '0.85rem' }}></i>
                        </button>

                        <button className="modal-action-btn" onClick={handlePrintData}>
                            <div className="modal-btn-icon" style={{ background: 'light-dark(#e2e8f0, #202d43)', color: 'light-dark(#2563eb, #22d3ee)' }}>
                                <i className="bi bi-printer"></i>
                            </div>
                            <div>
                                <p style={{ fontWeight: 700, fontSize: '0.9rem', margin: 0, color: 'light-dark(#0f172a, #f8fafc)' }}>Print Data</p>
                                <p style={{ fontSize: '0.75rem', color: 'light-dark(#475569, #94a3b8)', margin: 0 }}> Print saved records</p>
                            </div>
                            <i className="bi bi-chevron-right ms-auto text-muted" style={{ fontSize: '0.85rem' }}></i>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QaHub;