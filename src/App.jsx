import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import AcademicManagement from './pages/AcademicManagement';
import AttendanceManagement from './pages/AttendanceManagement';
import FeeManagement from './pages/FeeManagement';
import CommunicationManagement from './pages/CommunicationManagement';
import ReportManagement from './pages/ReportManagement';
import DocumentManagement from './pages/DocumentManagement';
import Settings from './pages/Settings';
import ApprovalsManagement from './pages/ApprovalsManagement';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

export default function App() {
  const [currentView, setCurrentView] = useState('Dashboard');
  
  // 1. Setup a lightweight state counter to broadcast signals between distant components
  const [triggerAddStudent, setTriggerAddStudent] = useState(0);

  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* 2. Pass the trigger event into the Topbar component frame */}
        <Topbar onNavigateToCommunication={() => setCurrentView('Communication')} />
        
        <main className="p-6 bg-gray-50 flex-1 overflow-y-auto overflow-x-hidden">
          {currentView === 'Dashboard' && <Dashboard />}
          
          {/* 3. Pass down the current broadcast count into the data module manager */}
          {currentView === 'User Management' && (
  <UserManagement 
    globalTriggerAdd={triggerAddStudent} 
    resetGlobalTrigger={() => setTriggerAddStudent(0)} // Added this line to reset the counter
  />
)}
          
          {currentView === 'Academic' && <AcademicManagement />}
          {currentView === 'Attendance' && <AttendanceManagement />}
          {currentView === 'Fees' && <FeeManagement />}
          {currentView === 'Communication' && <CommunicationManagement />}
          {currentView === 'Reports' && <ReportManagement />}
          {currentView === 'Documents' && <DocumentManagement />}
          {currentView === 'Settings' && <Settings />}
          {currentView === 'Approvals' && <ApprovalsManagement />}
        </main>
      </div>
    </div>
  );
}