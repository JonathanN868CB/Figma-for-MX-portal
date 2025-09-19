import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { MainLayout } from './components/MainLayout';
import { SignIn } from './components/pages/SignIn';
import { Dashboard } from './components/pages/Dashboard';
import { Aircraft } from './components/pages/Aircraft';
import { Checks } from './components/pages/Checks';
import { MaintenancePlanning } from './components/pages/MaintenancePlanning';
import { MaintenancePlanningHub } from './components/pages/MaintenancePlanningHub';
import { MaintenancePlanningWorkspace } from './components/pages/MaintenancePlanningWorkspace';
import { MaintenanceControl } from './components/pages/MaintenanceControl';
import { Projects } from './components/pages/Projects';
import { AircraftConformityHub } from './components/pages/AircraftConformityHub';
import { AircraftConformityWorkspace } from './components/pages/AircraftConformityWorkspace';
import { Training } from './components/pages/Training';
import { Docs } from './components/pages/Docs';
import { AdminUsers } from './components/pages/AdminUsers';
import { AdminSettings } from './components/pages/AdminSettings';
import { StyleGuide } from './components/pages/StyleGuide';
import { TenOrMoreHub } from './components/pages/TenOrMoreHub';
import { TenOrMoreAircraft } from './components/pages/TenOrMoreAircraft';
import { RIIRoster } from './components/pages/RIIRoster';
import { RTSAuthorizations } from './components/pages/RTSAuthorizations';
import { VendorApprovals } from './components/pages/VendorApprovals';
import { TrainingMatrix } from './components/pages/TrainingMatrix';
import { AlertsNotificationsHub } from './components/pages/AlertsNotificationsHub';
import { SLARuleBuilder } from './components/pages/SLARuleBuilder';
import { CassOverview } from './components/pages/CassOverview';
import { CassEventsLog } from './components/pages/CassEventsLog';
import { CassCapaBoard } from './components/pages/CassCapaBoard';
import { CassAircraftWorkspace } from './components/pages/CassAircraftWorkspace';
import { TerminalOGDHub } from './components/pages/TerminalOGDHub';
import { TerminalCrewSchedule } from './components/pages/TerminalCrewSchedule';
import { TerminalChecklists } from './components/pages/TerminalChecklists';
import { TerminalFacilities } from './components/pages/TerminalFacilities';
import { TerminalRequests } from './components/pages/TerminalRequests';
import { TerminalSOPs } from './components/pages/TerminalSOPs';
import { AIAssistant } from './components/pages/AIAssistant';
import { AISavedAnswers } from './components/pages/AISavedAnswers';
import { AIAdmin } from './components/pages/AIAdmin';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check if user prefers dark mode
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(prefersDark);
  }, []);

  useEffect(() => {
    // Apply dark class to document
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleSignIn = () => {
    setIsAuthenticated(true);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <SignIn onSignIn={handleSignIn} />;
  }

  return (
    <Router>
      <MainLayout onSignOut={handleSignOut} isDark={isDark} setIsDark={setIsDark}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/aircraft" element={<Aircraft />} />
          <Route path="/checks" element={<Checks />} />
          <Route path="/planning" element={<MaintenancePlanning />} />
          <Route path="/planning/hub" element={<MaintenancePlanningHub />} />
          <Route path="/planning/base/:baseId" element={<MaintenancePlanningWorkspace />} />
          <Route path="/control" element={<MaintenanceControl />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/conformity" element={<AircraftConformityHub />} />
          <Route path="/conformity/aircraft/:aircraftId" element={<AircraftConformityWorkspace />} />
          <Route path="/ten-or-more" element={<TenOrMoreHub />} />
          <Route path="/ten-or-more/aircraft/:aircraftId" element={<TenOrMoreAircraft />} />
          <Route path="/ten-or-more/rii-roster" element={<RIIRoster />} />
          <Route path="/ten-or-more/rts-authorizations" element={<RTSAuthorizations />} />
          <Route path="/ten-or-more/vendor-approvals" element={<VendorApprovals />} />
          <Route path="/ten-or-more/training-matrix" element={<TrainingMatrix />} />
          <Route path="/ten-or-more/cass" element={<CassOverview />} />
          <Route path="/ten-or-more/cass/events" element={<CassEventsLog />} />
          <Route path="/ten-or-more/cass/capa" element={<CassCapaBoard />} />
          <Route path="/ten-or-more/cass/aircraft/:aircraftId" element={<CassAircraftWorkspace />} />
          <Route path="/notifications" element={<AlertsNotificationsHub />} />
          <Route path="/notifications/sla-rules/new" element={<SLARuleBuilder />} />
          <Route path="/terminal-ogd" element={<TerminalOGDHub />} />
          <Route path="/terminal-ogd/crew" element={<TerminalCrewSchedule />} />
          <Route path="/terminal-ogd/checklists" element={<TerminalChecklists />} />
          <Route path="/terminal-ogd/facilities" element={<TerminalFacilities />} />
          <Route path="/terminal-ogd/requests" element={<TerminalRequests />} />
          <Route path="/terminal-ogd/sops" element={<TerminalSOPs />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/ai-assistant/saved" element={<AISavedAnswers />} />
          <Route path="/ai-assistant/admin" element={<AIAdmin />} />
          <Route path="/training" element={<Training />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/style-guide" element={<StyleGuide />} />
          {/* Catch-all route for undefined paths */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}