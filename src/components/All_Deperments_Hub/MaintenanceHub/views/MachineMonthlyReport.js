import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { machineMonthlyReports } from '../data/machineData';

const MachineMonthlyReport = () => {
    const navigate = useNavigate();
    const [showOptionsModal, setShowOptionsModal] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);

    const handleCardClick = (report) => {
        setSelectedCard(report);
        setShowOptionsModal(true);
    };

    const handleAction = (actionType) => {
        const basePath = "/Maintenance/Machine";
        const reportId = selectedCard.id;

        if (actionType === 'fill') {
            switch (reportId) {
                case "mc_breakdown_summary": navigate(`${basePath}/breakdown-summary`); break;
                case "why_why_analysis": navigate(`${basePath}/why-why-analysis`); break;
                case "critical_spares": navigate(`${basePath}/critical-spares`); break;
                default: alert("🚧 Form logic coming soon!");
            }
        } else if (actionType === 'view') {
            navigate(`/maintenance-view/${reportId}`);
        } else if (actionType === 'print') {
            navigate(`${basePath}/${reportId}-print`);
        }

        closeModal();
    };

    const closeModal = () => {
        setShowOptionsModal(false);
        setSelectedCard(null);
    };

    return (
        <div className="maintenance-page-wrapper machine-monthly-report-theme">
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />

            <style>{`
    .machine-monthly-report-theme {
        --mmr-bg: var(--app-bg, #f1f5f9);
        --mmr-text: var(--app-text, #0f172a);
        --mmr-muted: var(--app-text-muted, #64748b);
        --mmr-primary: var(--app-primary, #2563eb);
        --mmr-border: var(--app-border, #cbd5e1);
        --mmr-card: var(--app-card, #ffffff);
        --mmr-surface: var(--app-input, #f8fafc);
        --mmr-success-bg: var(--app-success-soft, #ecfdf5);
        --mmr-success: var(--app-success, #15803d);
        --mmr-success-border: var(--app-success, #15803d);
        --mmr-dev-border: var(--app-border, #cbd5e1);
        --mmr-input: var(--app-input, #f8fafc);
        --mmr-hover: var(--app-hover, #e2e8f0);
        --mmr-overlay: var(--app-modal-overlay, rgba(15,23,42,0.55));
        --mmr-card-shadow: var(--app-card-shadow, 0 4px 12px rgba(15,23,42,0.06));
        --mmr-card-hover-shadow: 0 12px 24px rgba(37,99,235,0.12);
        --mmr-action-shadow: 0 6px 18px rgba(15,23,42,0.10);
    }

    html[data-theme="dark"] .machine-monthly-report-theme {
        --mmr-bg: #0f172a;
        --mmr-text: #f8fafc;
        --mmr-muted: #94a3b8;
        --mmr-primary: #22d3ee;
        --mmr-border: #263750;
        --mmr-card: #182338;
        --mmr-surface: #202d43;
        --mmr-success-bg: #0f2f25;
        --mmr-success: #4ade80;
        --mmr-success-border: #166534;
        --mmr-dev-border: #3b4b63;
        --mmr-input: #111c2f;
        --mmr-hover: #16243a;
        --mmr-overlay: rgba(2,6,23,0.78);
        --mmr-card-shadow: 0 4px 10px rgba(0,0,0,0.18);
        --mmr-card-hover-shadow: 0 20px 40px rgba(34,211,238,0.10);
        --mmr-action-shadow: 0 6px 18px rgba(0,0,0,0.22);
    }


                .machine-monthly-report-theme { 
                    position: relative; 
                    min-height: 100vh; 
                    background-color: var(--mmr-bg); 
                    font-family: 'Inter', sans-serif; 
                    overflow-x: hidden;
                    color: var(--mmr-text);
                }

                .machine-monthly-report-theme .text-muted {
                    color: var(--mmr-muted) !important;
                }

                .machine-monthly-report-theme .hub-main-navbar { 
                    position: sticky; 
                    top: 0; 
                    background: var(--mmr-bg); 
                    min-height: 100px; 
                    display: flex; 
                    justify-content: space-between; 
                    align-items: center; 
                    padding: 0 2rem; 
                    box-shadow: 0 1px 0 var(--mmr-border); 
                    z-index: 1000; 
                    gap: 15px;  
                }

                @media (min-width: 768px) { 
                    .machine-monthly-report-theme .hub-main-navbar { 
                        padding: 0 40px; 
                    } 
                }

                .machine-monthly-report-theme .nav-brand-section { 
                    font-weight: 800; 
                    color: var(--mmr-primary); 
                    font-size: 1.2rem; 
                    display: flex; 
                    align-items: center; 
                    gap: 10px; 
                    cursor: pointer; 
                }

                .machine-monthly-report-theme .main-content-area { 
                    padding: 50px 15px 80px; 
                    max-width: 1500px; 
                    margin-left: 20px; 
                }

                .machine-monthly-report-theme .back-link { 
                    cursor: pointer; 
                    color: var(--mmr-muted); 
                    font-weight: 700; 
                    margin-bottom: 2rem; 
                    display: inline-flex; 
                    align-items: center; 
                    gap: 8px; 
                    transition: 0.2s; 
                    font-size: 0.9rem; 
                }

                .machine-monthly-report-theme .back-link:hover {
                    color: var(--mmr-primary);
                }

                .machine-monthly-report-theme .report-card-ui { 
                    background: var(--mmr-card); 
                    border-radius: 24px; 
                    padding: 30px 25px; 
                    border: 1px solid var(--mmr-border); 
                    transition: 0.3s; 
                    cursor: pointer; 
                    height: 100%; 
                    position: relative; 
                    display: flex; 
                    flex-direction: column; 
                    box-shadow: var(--mmr-card-shadow);
                }

                .machine-monthly-report-theme .report-card-ui:hover { 
                    transform: translateY(-8px); 
                    box-shadow: var(--mmr-card-hover-shadow); 
                    border-color: var(--mmr-primary); 
                }

                .machine-monthly-report-theme .card-header-line { 
                    position: absolute; 
                    top: 0; 
                    left: 0; 
                    right: 0; 
                    height: 6px; 
                    border-radius: 24px 24px 0 0; 
                }

                .machine-monthly-report-theme .icon-box-wrapper { 
                    width: 55px; 
                    height: 55px; 
                    border-radius: 15px; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    font-size: 1.6rem; 
                    margin-bottom: 25px; 
                }

                .machine-monthly-report-theme .card-main-title { 
                    font-weight: 800; 
                    color: var(--mmr-text) !important; 
                    font-size: 1.4rem; 
                    margin-bottom: 25px; 
                    min-height: 70px; 
                    line-height: 1.3; 
                }

                .machine-monthly-report-theme .meta-pill-ui { 
                    display: flex; 
                    align-items: center; 
                    justify-content: space-between; 
                    background: var(--mmr-surface); 
                    padding: 10px 16px; 
                    border-radius: 12px; 
                    border: 1px solid var(--mmr-border); 
                    font-size: 0.85rem; 
                    color: var(--mmr-muted); 
                    font-weight: 600; 
                    margin-bottom: 10px; 
                }

                .machine-monthly-report-theme .meta-pill-ui b { 
                    color: var(--mmr-text); 
                    font-weight: 800; 
                }

                /* ✅ Live / Under Development Badges */
                .machine-monthly-report-theme .status-badge {
                    position: absolute; 
                    top: 16px; 
                    right: 16px;
                    padding: 5px 10px;
                    border-radius: 4px;
                    font-size: 0.65rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    display: flex; 
                    align-items: center; 
                    gap: 6px;
                }

                .machine-monthly-report-theme .status-live { 
                    background: var(--mmr-success-bg); 
                    color: var(--mmr-success); 
                    border: 1px solid var(--mmr-success-border); 
                }

                .machine-monthly-report-theme .status-dev { 
                    background: var(--mmr-surface); 
                    color: var(--mmr-muted); 
                    border: 1px solid var(--mmr-dev-border); 
                }

                /* Icon Animations */
                .machine-monthly-report-theme .pulse-icon { 
                    animation: machineMonthlyPulseAnim 2s infinite; 
                    font-size: 0.8rem; 
                }

                @keyframes machineMonthlyPulseAnim { 
                    0% { 
                        opacity: 1; 
                        transform: scale(1); 
                    } 

                    50% { 
                        opacity: 0.5; 
                        transform: scale(0.8); 
                    } 

                    100% { 
                        opacity: 1; 
                        transform: scale(1); 
                    } 
                }

                .machine-monthly-report-theme .spin-icon { 
                    animation: machineMonthlySpinAnim 4s linear infinite; 
                    font-size: 0.8rem; 
                }

                @keyframes machineMonthlySpinAnim { 
                    100% { 
                        transform: rotate(360deg); 
                    } 
                }

                /* Modal Unified Styles */
                .machine-monthly-report-theme .modal-overlay-ui { 
                    position: fixed; 
                    inset: 0; 
                    background: var(--mmr-overlay); 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    z-index: 100000; 
                    backdrop-filter: blur(4px); 
                    animation: machineMonthlyFadeIn 0.15s ease; 
                }

                @keyframes machineMonthlyFadeIn { 
                    from { opacity: 0; } 
                    to { opacity: 1; } 
                }

                @keyframes machineMonthlySlideUp { 
                    from { 
                        transform: translateY(24px); 
                        opacity: 0; 
                    } 

                    to { 
                        transform: translateY(0); 
                        opacity: 1; 
                    } 
                }

                .machine-monthly-report-theme .modal-action-btn { 
                    display: flex; 
                    align-items: center; 
                    gap: 14px; 
                    padding: 14px 16px; 
                    border-radius: 8px; 
                    border: 1.5px solid var(--mmr-border); 
                    background: var(--mmr-input); 
                    cursor: pointer; 
                    text-align: left; 
                    width: 100%; 
                    transition: all 0.2s; 
                    margin-bottom: 10px; 
                    font-family: 'Inter', sans-serif; 
                    color: var(--mmr-text);
                }

                .machine-monthly-report-theme .modal-action-btn:hover { 
                    transform: translateY(-2px); 
                    box-shadow: var(--mmr-action-shadow); 
                    border-color: var(--mmr-primary); 
                    background: var(--mmr-hover);
                }

                .machine-monthly-report-theme .modal-action-btn:last-child { 
                    margin-bottom: 0; 
                }

                .machine-monthly-report-theme .modal-btn-icon { 
                    width: 42px; 
                    height: 42px; 
                    border-radius: 6px; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    font-size: 1.2rem; 
                    flex-shrink: 0; 
                }
            `}</style>

            <nav className="hub-main-navbar">
                {/* Left Side: Back Button */}
                <div
                    className="nav-brand-section"
                    onClick={() => navigate('/Maintenance/Machine')}
                    style={{ position: 'relative', zIndex: 2 }}
                >
                    <i className="bi bi-arrow-left-circle"></i>
                    <span>Back To Maintenance</span>
                </div>

                {/* Exact Center: Header */}
                <header className="text-center" style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 'max-content',
                    pointerEvents: 'none'
                }}>
                    <h1 style={{
                        fontWeight: 900,
                        color: 'var(--mmr-primary)',
                        fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                        margin: '0 0 4px 0'
                    }}>
                        Monthly Analysis & Audits
                    </h1>

                    <p className="text-muted" style={{ margin: 0, fontSize: '0.85rem' }}>
                        Breakdown summaries, why-why analysis, and inventory reviews
                    </p>
                </header>
            </nav>

            <div className="main-content-area">
                {/* <div className="back-link" onClick={() => navigate('/Maintenance/Machine')}>
                    <i className="bi bi-arrow-left"></i> Back to Hub
                </div> */}

                {/* <header className="text-center mb-5 px-2">
                    <h1 style={{ fontWeight: 900, color: '#0f172a', fontSize: 'clamp(1.8rem, 5vw, 2.8rem)' }}>Monthly Analysis & Audits</h1>
                    <p className="text-muted">Breakdown summaries, why-why analysis, and inventory reviews</p>
                </header> */}

                <div className="row g-4 px-2">
                    {machineMonthlyReports.map((report) => (
                        <div key={report.id} className="col-12 col-md-6 col-lg-4">
                            <div
                                className="report-card-ui"
                                onClick={() => handleCardClick(report)}
                            >
                                <div
                                    className="card-header-line"
                                    style={{ backgroundColor: report.color }}
                                ></div>

                                {/* ✅ Live / Dev Badge */}
                                <div className={`status-badge ${report.isLive ? 'status-live' : 'status-dev'}`}>
                                    {report.isLive ? (
                                        <>
                                            <i className="bi bi-broadcast pulse-icon"></i> Live
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-gear-wide-connected spin-icon"></i> Under Development
                                        </>
                                    )}
                                </div>

                                <div
                                    className="icon-box-wrapper"
                                    style={{
                                        backgroundColor: `${report.color}15`,
                                        color: report.color
                                    }}
                                >
                                    <i className={`bi ${report.icon}`}></i>
                                </div>

                                <div className="card-main-title">
                                    {report.title}
                                </div>

                                <div className="mt-auto">
                                    <div className="meta-pill-ui">
                                        <span>Form:</span>
                                        <b>{report.formNo}</b>
                                    </div>

                                    <div className="meta-pill-ui">
                                        <span>Responsibility:</span>
                                        <b>{report.responsibility.split('/')[0]}</b>
                                    </div>

                                    <div className="mt-4 text-end">
                                        <i
                                            className="bi bi-arrow-right-circle-fill"
                                            style={{
                                                fontSize: '1.8rem',
                                                color: report.color
                                            }}
                                        ></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Unified Modal */}
            {showOptionsModal && selectedCard && (
                <div className="modal-overlay-ui" onClick={closeModal}>
                    <div
                        style={{
                            background: 'var(--mmr-card)',
                            border: '1px solid var(--mmr-border)',
                            borderRadius: '12px',
                            padding: '2rem',
                            width: '100%',
                            maxWidth: '400px',
                            position: 'relative',
                            animation: 'machineMonthlySlideUp 0.2s ease'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            style={{
                                position: 'absolute',
                                top: '14px',
                                right: '16px',
                                background: 'var(--mmr-surface)',
                                border: '1px solid var(--mmr-border)',
                                borderRadius: '4px',
                                width: '32px',
                                height: '32px',
                                cursor: 'pointer',
                                color: 'var(--mmr-muted)'
                            }}
                            onClick={closeModal}
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            marginBottom: 16
                        }}>
                            <div style={{
                                width: 46,
                                height: 46,
                                borderRadius: 8,
                                background: `${selectedCard.color}15`,
                                color: selectedCard.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.4rem'
                            }}>
                                <i className={`bi ${selectedCard.icon}`}></i>
                            </div>

                            <div style={{ textAlign: 'left' }}>
                                <p style={{
                                    fontWeight: 800,
                                    fontSize: '0.95rem',
                                    margin: 0,
                                    color: 'var(--mmr-text)'
                                }}>
                                    {selectedCard.title}
                                </p>

                                <p style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--mmr-muted)',
                                    margin: 0
                                }}>
                                    Form: {selectedCard.formNo || "N/A"}
                                </p>
                            </div>
                        </div>

                        <div style={{
                            borderTop: '1px solid var(--mmr-border)',
                            margin: '16px 0'
                        }}></div>

                        <p style={{
                            fontSize: '0.78rem',
                            color: 'var(--mmr-muted)',
                            fontWeight: 600,
                            marginBottom: 14,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            textAlign: 'left'
                        }}>
                            What would you like to do?
                        </p>

                        <button
                            className="modal-action-btn"
                            onClick={() => handleAction('fill')}
                        >
                            <div
                                className="modal-btn-icon"
                                style={{
                                    background: 'var(--mmr-surface)',
                                    color: 'var(--mmr-primary)'
                                }}
                            >
                                <i className="bi bi-pencil-square"></i>
                            </div>

                            <div>
                                <p style={{
                                    fontWeight: 700,
                                    fontSize: '0.9rem',
                                    margin: 0,
                                    color: 'var(--mmr-text)'
                                }}>
                                    Fill Data
                                </p>

                                <p style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--mmr-muted)',
                                    margin: 0
                                }}>
                                    Enter new data into the form
                                </p>
                            </div>

                            <i className="bi bi-chevron-right ms-auto text-muted"></i>
                        </button>

                        <button
                            className="modal-action-btn"
                            onClick={() => handleAction('view')}
                        >
                            <div
                                className="modal-btn-icon"
                                style={{
                                    background: 'var(--mmr-surface)',
                                    color: 'var(--mmr-primary)'
                                }}
                            >
                                <i className="bi bi-eye"></i>
                            </div>

                            <div>
                                <p style={{
                                    fontWeight: 700,
                                    fontSize: '0.9rem',
                                    margin: 0,
                                    color: 'var(--mmr-text)'
                                }}>
                                    View Data
                                </p>

                                <p style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--mmr-muted)',
                                    margin: 0
                                }}>
                                    View saved records from the database
                                </p>
                            </div>

                            <i className="bi bi-chevron-right ms-auto text-muted"></i>
                        </button>

                        <button
                            className="modal-action-btn"
                            onClick={() => handleAction('print')}
                        >
                            <div
                                className="modal-btn-icon"
                                style={{
                                    background: 'var(--mmr-surface)',
                                    color: 'var(--mmr-primary)'
                                }}
                            >
                                <i className="bi bi-printer"></i>
                            </div>

                            <div>
                                <p style={{
                                    fontWeight: 700,
                                    fontSize: '0.9rem',
                                    margin: 0,
                                    color: 'var(--mmr-text)'
                                }}>
                                    Print Data
                                </p>

                                <p style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--mmr-muted)',
                                    margin: 0
                                }}>
                                    Print saved records
                                </p>
                            </div>

                            <i className="bi bi-chevron-right ms-auto text-muted"></i>
                        </button>

                    </div>
                </div>
            )}
        </div>
    );
};

export default MachineMonthlyReport;