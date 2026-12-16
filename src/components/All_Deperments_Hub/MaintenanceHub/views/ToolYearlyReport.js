import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toolYearlyReports } from '../data/ToolMachineData';

const ToolYearlyReport = () => {
    const navigate = useNavigate();
    const [selectedCard, setSelectedCard] = useState(null);

    const fillRoutes = {
        master_list_tool: 'master-tool-list',
        master_list_gauges: 'master-gauge-list',
        list_welding_fixture: 'welding-fixture-list'
    };

    const actions = [
        ['fill', 'bi-pencil-square', 'Fill Data', 'Enter new data into the form'],
        ['view', 'bi-eye', 'View Data', 'View saved records from the database'],
        ['print', 'bi-printer', 'Print Data', 'Print saved records']
    ];

    const closeModal = () => setSelectedCard(null);

    const handleAction = (type) => {
        if (!selectedCard) return;

        const basePath = '/Maintenance/Tool';
        const id = selectedCard.id;

        if (type === 'fill') {
            const route = fillRoutes[id];
            route ? navigate(`${basePath}/${route}`) : alert('🚧 Yearly Tool Form coming soon!');
        } else if (type === 'view') {
            navigate(`/maintenance-view/${id}`);
        } else if (type === 'print') {
            navigate(`${basePath}/${id}-print`);
        }

        closeModal();
    };

    return (
        <div className="maintenance-page-wrapper theme-tool-yearly-report">
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />

            <style>{`
                .theme-tool-yearly-report {
                    --mr-bg: var(--app-bg, #f1f5f9);
                    --mr-card: var(--app-card, #ffffff);
                    --mr-text: var(--app-text, #0f172a);
                    --mr-muted: var(--app-text-muted, #64748b);
                    --mr-accent: var(--app-primary, #2563eb);
                    --mr-accent-hover: #1d4ed8;
                    --mr-border: var(--app-border, #cbd5e1);
                    --mr-soft: var(--app-hover, #e2e8f0);
                    --mr-icon-bg: var(--app-info-soft, #eff6ff);
                    --mr-input: var(--app-input, #f8fafc);
                    --mr-hover: var(--app-hover, #e2e8f0);
                    --mr-success-bg: var(--app-success-soft, #ecfdf5);
                    --mr-success: var(--app-success, #15803d);
                    --mr-success-border: #86efac;
                    --mr-dev-border: var(--app-border, #cbd5e1);
                    --mr-shadow: rgba(15,23,42,.08);
                    --mr-hover-shadow: rgba(37,99,235,.12);
                    --mr-overlay: var(--app-modal-overlay, rgba(15,23,42,.55));
                }

                html[data-theme="dark"] .theme-tool-yearly-report {
                    --mr-bg: #0f172a;
                    --mr-card: #182338;
                    --mr-text: #f8fafc;
                    --mr-muted: #94a3b8;
                    --mr-accent: #22d3ee;
                    --mr-accent-hover: #67e8f9;
                    --mr-border: #263750;
                    --mr-soft: #202d43;
                    --mr-icon-bg: #10293a;
                    --mr-input: #111c2f;
                    --mr-hover: #16243a;
                    --mr-success-bg: #0f2f25;
                    --mr-success: #4ade80;
                    --mr-success-border: #166534;
                    --mr-dev-border: #3b4b63;
                    --mr-shadow: rgba(0,0,0,.18);
                    --mr-hover-shadow: rgba(34,211,238,.10);
                    --mr-overlay: rgba(2,6,23,.78);
                }

                .theme-tool-yearly-report {
                    min-height: 100vh;
                    background: var(--mr-bg);
                    font-family: 'Inter', sans-serif;
                    overflow-x: hidden;
                    color: var(--mr-text);
                }

                .theme-tool-yearly-report .text-muted {
                    color: var(--mr-muted) !important;
                }

                .theme-tool-yearly-report .hub-main-navbar {
                    position: fixed;
                    top: 0;
                    width: 100%;
                    height: 75px;
                    background: var(--mr-bg);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 40px;
                    border-bottom: 1px solid var(--mr-border);
                    box-shadow: 0 2px 10px var(--mr-shadow);
                    z-index: 10000;
                }

                .theme-tool-yearly-report .nav-brand-section {
                    font-weight: 800;
                    color: var(--mr-accent);
                    font-size: 1.25rem;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                    z-index: 2;
                    transition: .2s;
                }

                .theme-tool-yearly-report .nav-brand-section:hover {
                    color: var(--mr-accent-hover);
                }

                .theme-tool-yearly-report .main-content-area {
                    padding: 110px 15px 80px;
                    max-width: 1540px;
                    margin: 0 auto;
                }

                .theme-tool-yearly-report .report-card-ui {
                    background: var(--mr-card);
                    border: 1px solid var(--mr-border);
                    border-radius: 24px;
                    padding: 35px 25px;
                    height: 100%;
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    cursor: pointer;
                    transition: .3s;
                    box-shadow: 0 4px 10px var(--mr-shadow);
                }

                .theme-tool-yearly-report .report-card-ui:hover {
                    transform: translateY(-8px);
                    border-color: var(--mr-accent);
                    box-shadow: 0 20px 40px var(--mr-hover-shadow);
                }

                .theme-tool-yearly-report .card-header-line {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 6px;
                    border-radius: 24px 24px 0 0;
                }

                .theme-tool-yearly-report .icon-box-wrapper {
                    width: 55px;
                    height: 55px;
                    border-radius: 15px;
                    background: var(--mr-icon-bg) !important;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.6rem;
                    margin-bottom: 25px;
                }

                .theme-tool-yearly-report .card-main-title {
                    font-weight: 800;
                    color: var(--mr-text) !important;
                    font-size: 1.4rem;
                    margin-bottom: 25px;
                    min-height: 70px;
                    line-height: 1.3;
                    padding-right: 120px;
                }

                .theme-tool-yearly-report .meta-pill-ui {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    background: var(--mr-soft);
                    border: 1px solid var(--mr-border);
                    padding: 10px 16px;
                    border-radius: 12px;
                    font-size: .85rem;
                    color: var(--mr-muted);
                    font-weight: 600;
                    margin-bottom: 10px;
                }

                .theme-tool-yearly-report .meta-pill-ui b {
                    color: var(--mr-text);
                    font-weight: 800;
                }

                .theme-tool-yearly-report .status-badge {
                    position: absolute;
                    top: 16px;
                    right: 16px;
                    padding: 5px 10px;
                    border-radius: 4px;
                    font-size: .65rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: .05em;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }

                .theme-tool-yearly-report .status-live {
                    background: var(--mr-success-bg);
                    color: var(--mr-success);
                    border: 1px solid var(--mr-success-border);
                }

                .theme-tool-yearly-report .status-dev {
                    background: var(--mr-soft);
                    color: var(--mr-muted);
                    border: 1px solid var(--mr-dev-border);
                }

                .theme-tool-yearly-report .pulse-icon { animation: theme-tool-yearly-report-pulseAnim 2s infinite; }
                .theme-tool-yearly-report .spin-icon { animation: theme-tool-yearly-report-spinAnim 4s linear infinite; }

                @keyframes theme-tool-yearly-report-pulseAnim {
                    0%,100% { opacity: 1; transform: scale(1); }
                    50% { opacity: .5; transform: scale(.8); }
                }

                @keyframes theme-tool-yearly-report-spinAnim {
                    100% { transform: rotate(360deg); }
                }

                .theme-tool-yearly-report .modal-overlay-ui {
                    position: fixed;
                    inset: 0;
                    background: var(--mr-overlay);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 100000;
                    backdrop-filter: blur(4px);
                }

                .theme-tool-yearly-report .modal-box {
                    width: 100%;
                    max-width: 400px;
                    background: var(--mr-card);
                    border: 1px solid var(--mr-border);
                    border-radius: 12px;
                    padding: 2rem;
                    position: relative;
                }

                .theme-tool-yearly-report .modal-close-btn {
                    position: absolute;
                    top: 14px;
                    right: 16px;
                    width: 32px;
                    height: 32px;
                    background: var(--mr-soft);
                    color: var(--mr-muted);
                    border: 1px solid var(--mr-border);
                    border-radius: 4px;
                    cursor: pointer;
                }

                .theme-tool-yearly-report .modal-action-btn {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 14px 16px;
                    margin-bottom: 10px;
                    background: var(--mr-input);
                    color: var(--mr-text);
                    border: 1px solid var(--mr-border);
                    border-radius: 8px;
                    cursor: pointer;
                    text-align: left;
                    transition: .2s;
                }

                .theme-tool-yearly-report .modal-action-btn:hover {
                    transform: translateY(-2px);
                    background: var(--mr-hover);
                    border-color: var(--mr-accent);
                }

                .theme-tool-yearly-report .modal-action-btn:last-child {
                    margin-bottom: 0;
                }

                .theme-tool-yearly-report .modal-btn-icon {
                    width: 42px;
                    height: 42px;
                    border-radius: 6px;
                    background: var(--mr-soft);
                    color: var(--mr-accent);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.2rem;
                    flex-shrink: 0;
                }

                @media (max-width: 767px) {
                    .theme-tool-yearly-report .hub-main-navbar { padding: 0 16px; }
                    .theme-tool-yearly-report .main-content-area { padding: 100px 8px 60px; }
                    .theme-tool-yearly-report .card-main-title { padding-right: 90px; }
                }
            `}</style>

            <nav className="hub-main-navbar">
                <div
                    className="nav-brand-section"
                    onClick={() => navigate('/Maintenance/Tool')}
                >
                    <i className="bi bi-arrow-left-circle"></i>
                    <span>Tool Yearly Reports</span>
                </div>

                <header
                    className="text-center"
                    style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 'max-content',
                        pointerEvents: 'none'
                    }}
                >
                    <h1
                        style={{
                            fontWeight: 900,
                            color: 'var(--mr-accent)',
                            fontSize: 'clamp(1.2rem,3vw,1.8rem)',
                            margin: '0 0 4px'
                        }}
                    >
                        Tooling Asset Management
                    </h1>

                    <p className="text-muted" style={{ margin: 0, fontSize: '.85rem' }}>
                        Yearly master lists and annual fixture audits
                    </p>
                </header>
            </nav>

            <div className="main-content-area">
                <div className="row g-4 px-2">
                    {toolYearlyReports.map((report) => (
                        <div key={report.id} className="col-12 col-md-6 col-lg-4">
                            <div
                                className="report-card-ui"
                                onClick={() => setSelectedCard(report)}
                            >
                                <div
                                    className="card-header-line"
                                    style={{ backgroundColor: report.color }}
                                />

                                <div className={`status-badge ${report.isLive ? 'status-live' : 'status-dev'}`}>
                                    {report.isLive
                                        ? <><i className="bi bi-broadcast pulse-icon"></i> Live</>
                                        : <><i className="bi bi-gear-wide-connected spin-icon"></i> Under Development</>
                                    }
                                </div>

                                <div
                                    className="icon-box-wrapper"
                                    style={{ color: report.color }}
                                >
                                    <i className={`bi ${report.icon}`}></i>
                                </div>

                                <div className="card-main-title">
                                    {report.title}
                                </div>

                                <div className="mt-auto">
                                    <div className="meta-pill-ui">
                                        <span>Form No:</span>
                                        <b>{report.formNo}</b>
                                    </div>

                                    <div className="meta-pill-ui">
                                        <span>Freq:</span>
                                        <b>Yearly</b>
                                    </div>

                                    <div className="mt-4 text-end">
                                        <i
                                            className="bi bi-arrow-right-circle-fill"
                                            style={{ fontSize: '1.8rem', color: report.color }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedCard && (
                <div className="modal-overlay-ui" onClick={closeModal}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close-btn" onClick={closeModal}>
                            <i className="bi bi-x-lg"></i>
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                            <div
                                style={{
                                    width: 46,
                                    height: 46,
                                    borderRadius: 8,
                                    background: 'var(--mr-icon-bg)',
                                    color: selectedCard.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.4rem'
                                }}
                            >
                                <i className={`bi ${selectedCard.icon}`}></i>
                            </div>

                            <div>
                                <p style={{ fontWeight: 800, fontSize: '.95rem', margin: 0, color: 'var(--mr-text)' }}>
                                    {selectedCard.title}
                                </p>

                                <p style={{ fontSize: '.75rem', color: 'var(--mr-muted)', margin: 0 }}>
                                    Form: {selectedCard.formNo || 'N/A'}
                                </p>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid var(--mr-border)', margin: '16px 0' }} />

                        <p
                            style={{
                                fontSize: '.78rem',
                                color: 'var(--mr-muted)',
                                fontWeight: 600,
                                marginBottom: 14,
                                textTransform: 'uppercase',
                                letterSpacing: '.06em'
                            }}
                        >
                            What would you like to do?
                        </p>

                        {actions.map(([type, icon, title, desc]) => (
                            <button
                                key={type}
                                className="modal-action-btn"
                                onClick={() => handleAction(type)}
                            >
                                <div className="modal-btn-icon">
                                    <i className={`bi ${icon}`}></i>
                                </div>

                                <div>
                                    <p style={{ fontWeight: 700, fontSize: '.9rem', margin: 0, color: 'var(--mr-text)' }}>
                                        {title}
                                    </p>

                                    <p style={{ fontSize: '.75rem', color: 'var(--mr-muted)', margin: 0 }}>
                                        {desc}
                                    </p>
                                </div>

                                <i className="bi bi-chevron-right ms-auto text-muted"></i>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ToolYearlyReport;