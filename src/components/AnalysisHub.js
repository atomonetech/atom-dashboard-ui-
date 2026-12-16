import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import AnalysisHubLanding from './AnalysisHubLanding';
import DepartmentHierarchy from './DepartmentHierarchy';
import TeamHierarchy from './TeamHierarchy';
import ReportDetails from './ReportDetails';


function AnalysisHubContent({
  currentView,
  selectedAnalysis,
  selectedDepartment,
  selectedHeadEmail,
  initialSearchFilter,
  handleAnalysisClick,
  handleDepartmentClick,
  handleBackToDepartments,
  handleBackToLanding,
  handleViewReports,
  handleBackFromReports
}) {
  return (
    <motion.div
      key={currentView}
      className="analysis-hub-content"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {currentView === 'landing' && (
        <AnalysisHubLanding onAnalysisClick={handleAnalysisClick} />
      )}

      {currentView === 'departments' && (
        <DepartmentHierarchy
          analysisType={selectedAnalysis}
          onDepartmentClick={handleDepartmentClick}
          onBack={handleBackToLanding}
        />
      )}

      {currentView === 'teamHierarchy' && (
        <TeamHierarchy
          department={selectedDepartment}
          analysisType={selectedAnalysis}
          onBack={handleBackToDepartments}
          onViewReports={handleViewReports}
        />
      )}

      {currentView === 'reports' && (
        <ReportDetails
          department={selectedDepartment}
          headEmail={selectedHeadEmail}
          initialSearch={initialSearchFilter}
          onBack={handleBackFromReports}
        />
      )}
    </motion.div>
  );
}


export default function AnalysisHub() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedHeadEmail, setSelectedHeadEmail] = useState("");
  const [initialSearchFilter, setInitialSearchFilter] = useState("");
  const [breadcrumb, setBreadcrumb] = useState(['Analysis Hub']);

  const handleAnalysisClick = (analysisId, analysisTitle) => {
    setSelectedAnalysis(analysisId);
    setCurrentView('departments');
    setBreadcrumb(['Analysis Hub', analysisTitle || analysisId]);
  };

  const handleDepartmentClick = (deptName) => {
    setSelectedDepartment(deptName);
    setCurrentView('teamHierarchy');
    setBreadcrumb(['Analysis Hub', selectedAnalysis, deptName]);
  };

  const handleBackToDepartments = () => {
    setSelectedDepartment(null);
    setCurrentView('departments');
    setBreadcrumb(['Analysis Hub', selectedAnalysis]);
  };

  const handleBackToLanding = () => {
    setSelectedAnalysis(null);
    setSelectedDepartment(null);
    setCurrentView('landing');
    setBreadcrumb(['Analysis Hub']);
  };

  const handleViewReports = (headEmail, operatorName = "") => {
    setSelectedHeadEmail(headEmail);
    setInitialSearchFilter(operatorName);
    setCurrentView("reports");

    const displayLabel = operatorName
      ? `${operatorName}'s Logs`
      : 'Reports';

    setBreadcrumb([
      'Analysis Hub',
      selectedAnalysis,
      selectedDepartment,
      displayLabel
    ]);
  };

  const handleBackFromReports = () => {
    setInitialSearchFilter("");
    setCurrentView('teamHierarchy');
    setBreadcrumb([
      'Analysis Hub',
      selectedAnalysis,
      selectedDepartment
    ]);
  };

  return (
    <div className="analysis-hub-theme min-h-screen">

      <style>{`.analysis-hub-theme, .analysis-hub-theme .analysis-hub-content { background: var(--app-bg); color: var(--app-text); min-height: 100vh; }

        /* =========================================
           ANALYSIS HUB DARK THEME
           Same Theme as Maintenance Dashboard
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme {
          min-height: 100vh;
          background: #0f172a;
          color: #f8fafc;
          transition: background .3s, color .3s;
        }

        html[data-theme="dark"] .analysis-hub-theme .analysis-hub-content {
          min-height: 100vh;
          background: #0f172a;
          color: #f8fafc;
        }


        /* =========================================
           MAIN LIGHT BACKGROUND OVERRIDES
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .bg-white {
          background-color: #182338 !important;
        }

        html[data-theme="dark"] .analysis-hub-theme .bg-slate-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-gray-50 {
          background-color: #0f172a !important;
        }

        html[data-theme="dark"] .analysis-hub-theme .bg-slate-100,
        html[data-theme="dark"] .analysis-hub-theme .bg-gray-100 {
          background-color: #202d43 !important;
        }

        html[data-theme="dark"] .analysis-hub-theme .bg-slate-200,
        html[data-theme="dark"] .analysis-hub-theme .bg-gray-200 {
          background-color: #263750 !important;
        }


        /* =========================================
           GRADIENT BACKGROUND OVERRIDES
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .bg-gradient-to-br,
        html[data-theme="dark"] .analysis-hub-theme .bg-gradient-to-r,
        html[data-theme="dark"] .analysis-hub-theme .bg-gradient-to-b {
          background-image: none !important;
        }

        html[data-theme="dark"] .analysis-hub-theme .from-slate-50,
        html[data-theme="dark"] .analysis-hub-theme .via-white,
        html[data-theme="dark"] .analysis-hub-theme .to-slate-50 {
          --tw-gradient-from: #0f172a !important;
          --tw-gradient-to: #0f172a !important;
          --tw-gradient-stops: #0f172a, #0f172a !important;
        }


        /* =========================================
           CARD / PANEL STYLE
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .rounded-xl,
        html[data-theme="dark"] .analysis-hub-theme .rounded-2xl,
        html[data-theme="dark"] .analysis-hub-theme .rounded-3xl {
          border-color: #263750;
        }

        html[data-theme="dark"] .analysis-hub-theme .shadow-sm,
        html[data-theme="dark"] .analysis-hub-theme .shadow,
        html[data-theme="dark"] .analysis-hub-theme .shadow-md,
        html[data-theme="dark"] .analysis-hub-theme .shadow-lg,
        html[data-theme="dark"] .analysis-hub-theme .shadow-xl,
        html[data-theme="dark"] .analysis-hub-theme .shadow-2xl {
          --tw-shadow-color: rgba(0,0,0,.25) !important;
        }


        /* =========================================
           DARK BORDERS
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .border-slate-50,
        html[data-theme="dark"] .analysis-hub-theme .border-slate-100,
        html[data-theme="dark"] .analysis-hub-theme .border-slate-200,
        html[data-theme="dark"] .analysis-hub-theme .border-slate-300,
        html[data-theme="dark"] .analysis-hub-theme .border-gray-100,
        html[data-theme="dark"] .analysis-hub-theme .border-gray-200,
        html[data-theme="dark"] .analysis-hub-theme .border-gray-300 {
          border-color: #263750 !important;
        }

        html[data-theme="dark"] .analysis-hub-theme hr {
          border-color: #263750 !important;
        }


        /* =========================================
           MAIN TEXT
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .text-slate-950,
        html[data-theme="dark"] .analysis-hub-theme .text-slate-900,
        html[data-theme="dark"] .analysis-hub-theme .text-slate-800,
        html[data-theme="dark"] .analysis-hub-theme .text-slate-700,
        html[data-theme="dark"] .analysis-hub-theme .text-gray-950,
        html[data-theme="dark"] .analysis-hub-theme .text-gray-900,
        html[data-theme="dark"] .analysis-hub-theme .text-gray-800,
        html[data-theme="dark"] .analysis-hub-theme .text-gray-700 {
          color: #f8fafc !important;
        }


        /* =========================================
           MUTED TEXT
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .text-slate-600,
        html[data-theme="dark"] .analysis-hub-theme .text-slate-500,
        html[data-theme="dark"] .analysis-hub-theme .text-slate-400,
        html[data-theme="dark"] .analysis-hub-theme .text-gray-600,
        html[data-theme="dark"] .analysis-hub-theme .text-gray-500,
        html[data-theme="dark"] .analysis-hub-theme .text-gray-400 {
          color: #94a3b8 !important;
        }


        /* =========================================
           CYAN PRIMARY ACCENT
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .text-blue-500,
        html[data-theme="dark"] .analysis-hub-theme .text-blue-600,
        html[data-theme="dark"] .analysis-hub-theme .text-blue-700,
        html[data-theme="dark"] .analysis-hub-theme .text-indigo-500,
        html[data-theme="dark"] .analysis-hub-theme .text-indigo-600,
        html[data-theme="dark"] .analysis-hub-theme .text-cyan-500,
        html[data-theme="dark"] .analysis-hub-theme .text-cyan-600 {
          color: #22d3ee !important;
        }


        /* =========================================
           LIGHT BLUE / INDIGO BOXES
           -> DARK ICON / INFO BOXES
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .bg-blue-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-blue-100,
        html[data-theme="dark"] .analysis-hub-theme .bg-indigo-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-indigo-100,
        html[data-theme="dark"] .analysis-hub-theme .bg-cyan-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-cyan-100 {
          background-color: #10293a !important;
        }


        /* =========================================
           GREEN STATUS
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .bg-green-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-green-100,
        html[data-theme="dark"] .analysis-hub-theme .bg-emerald-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-emerald-100 {
          background-color: #0f2f25 !important;
        }

        html[data-theme="dark"] .analysis-hub-theme .text-green-600,
        html[data-theme="dark"] .analysis-hub-theme .text-green-700,
        html[data-theme="dark"] .analysis-hub-theme .text-emerald-600,
        html[data-theme="dark"] .analysis-hub-theme .text-emerald-700 {
          color: #4ade80 !important;
        }


        /* =========================================
           RED / ERROR STATUS
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .bg-red-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-red-100,
        html[data-theme="dark"] .analysis-hub-theme .bg-rose-50,
        html[data-theme="dark"] .analysis-hub-theme .bg-rose-100 {
          background-color: #3b161c !important;
        }
        html[data-theme="dark"] .analysis-hub-theme,
        html[data-theme="dark"] .analysis-hub-theme .analysis-hub-content {
            min-height: 100vh;
            background: #0f172a !important;
            color: #f8fafc;
        }
              
        html[data-theme="dark"] .analysis-hub-theme .analysis-hub-content > div {
            min-height: 100vh;
            background-color: #0f172a !important;
            background-image: none !important;
        }

        html[data-theme="dark"] .analysis-hub-theme .text-red-600,
        html[data-theme="dark"] .analysis-hub-theme .text-red-700,
        html[data-theme="dark"] .analysis-hub-theme .text-rose-600,
        html[data-theme="dark"] .analysis-hub-theme .text-rose-700 {
          color: #f87171 !important;
        }


        /* =========================================
           INPUT / SELECT / TEXTAREA
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme input,
        html[data-theme="dark"] .analysis-hub-theme select,
        html[data-theme="dark"] .analysis-hub-theme textarea {
          background-color: #111c2f;
          color: #f8fafc;
          border-color: #263750;
        }

        html[data-theme="dark"] .analysis-hub-theme input::placeholder,
        html[data-theme="dark"] .analysis-hub-theme textarea::placeholder {
          color: #64748b;
        }

        html[data-theme="dark"] .analysis-hub-theme input:focus,
        html[data-theme="dark"] .analysis-hub-theme select:focus,
        html[data-theme="dark"] .analysis-hub-theme textarea:focus {
          border-color: #22d3ee !important;
          outline-color: #22d3ee !important;
          box-shadow: 0 0 0 2px rgba(34,211,238,.08);
        }

        html[data-theme="dark"] .analysis-hub-theme select option {
          background: #182338;
          color: #f8fafc;
        }


        /* =========================================
           TABLES
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme table {
          color: #e2e8f0;
        }

        html[data-theme="dark"] .analysis-hub-theme thead {
          background: #202d43;
        }

        html[data-theme="dark"] .analysis-hub-theme th {
          background: #202d43 !important;
          color: #e2e8f0 !important;
          border-color: #263750 !important;
        }

        html[data-theme="dark"] .analysis-hub-theme td {
          color: #e2e8f0;
          border-color: #263750 !important;
        }

        html[data-theme="dark"] .analysis-hub-theme tbody tr {
          background: #182338;
        }

        html[data-theme="dark"] .analysis-hub-theme tbody tr:nth-child(even) {
          background: #162033;
        }


        /* =========================================
           COMMON CARD HOVER
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme .bg-white:hover {
          border-color: #22d3ee !important;
        }


        /* =========================================
           SCROLLBAR
        ========================================== */

        html[data-theme="dark"] .analysis-hub-theme ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        html[data-theme="dark"] .analysis-hub-theme ::-webkit-scrollbar-track {
          background: #0f172a;
        }

        html[data-theme="dark"] .analysis-hub-theme ::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 8px;
        }

        html[data-theme="dark"] .analysis-hub-theme ::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }


        /* =========================================
           RESPONSIVE
        ========================================== */

        @media (max-width: 768px) {
          .analysis-hub-theme {
            overflow-x: hidden;
          }
        }
      `}</style>

      <Suspense
        fallback={
          <div
            style={{
              height: '64px',
              background: 'var(--app-bg)',
              color: 'var(--app-text-muted)'
            }}
          />
        }
      >
      </Suspense>

      <AnalysisHubContent
        currentView={currentView}
        selectedAnalysis={selectedAnalysis}
        selectedDepartment={selectedDepartment}
        selectedHeadEmail={selectedHeadEmail}
        initialSearchFilter={initialSearchFilter}
        handleAnalysisClick={handleAnalysisClick}
        handleDepartmentClick={handleDepartmentClick}
        handleBackToDepartments={handleBackToDepartments}
        handleBackToLanding={handleBackToLanding}
        handleViewReports={handleViewReports}
        handleBackFromReports={handleBackFromReports}
      />
    </div>
  );
}