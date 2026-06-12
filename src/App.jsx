import { useState } from 'react';
import { Mail, X } from 'lucide-react';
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
import Login from './pages/Login';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

import { mockStudents, mockStudentAttendance, mockFeePayments, mockPendingDues, mockExams } from './data/mockUserData';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('Dashboard');

  // Central Dynamic Data Stores
  const [globalStudents, setGlobalStudents] = useState(mockStudents);
  const [globalAttendance, setGlobalAttendance] = useState(mockStudentAttendance);
  const [globalPayments, setGlobalPayments] = useState(mockFeePayments);
  const [globalDues, setGlobalDues] = useState(mockPendingDues);
  const [globalExams, setGlobalExams] = useState(mockExams);

  // Notifications & Outbound Email Broadcast Simulation Arrays
  const [notifications, setNotifications] = useState([]);
  const [activeEmailAlert, setActiveEmailAlert] = useState(null);

  // Parent Child Switcher Target Key
  const [activeChildId, setActiveChildId] = useState('STU-24001');

  // =========================================================
  // APP LOGIC TRAPEZOID: TRIGGER LIVE BROADCAST STREAMS
  // =========================================================
  const triggerGlobalUpdateEvent = (studentId, descriptionText) => {
    const studentObj = globalStudents.find(s => s.id === studentId);
    const targetName = studentObj ? studentObj.name : "Student Record";

    // 1. Compile state notification array stack
    const newNotification = {
      id: `NOTIF-${Date.now()}`,
      text: `[${targetName}] updates: ${descriptionText}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [newNotification, ...prev]);

    // 2. Launch SMTP Outbound Server Toast overlay matching request criteria
    setActiveEmailAlert({
      to: 'mageshwarigowri@gmail.com',
      subject: `EDUSMART Automated Portal Sync - ${targetName}`,
      body: `Notice: System logs indicate an instructor has modified academic/attendance metrics parameters for ${targetName}. Modification: ${descriptionText}`
    });
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={(profile) => {
      setCurrentUser(profile);
      setIsAuthenticated(true);
      if (profile.role === 'parent' && profile.childrenIds?.length > 0) {
        setActiveChildId(profile.childrenIds[0]);
      }
    }} />;
  }

  const role = currentUser?.role || 'parent';

  // Helper template element to wrap views and inject child switch controls on Parent Logins
  const wrapParentScopeGuard = (title, subtitle, component) => {
    if (role !== 'parent') return component;
    
    return (
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wide">Parent Dashboard Scope Controls</h2>
            <p className="text-xs text-gray-500">Isolating ledger accounts. Viewing metrics strictly matching your children allocation array nodes.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-600">Active Child Profile:</span>
            <select 
              value={activeChildId} 
              onChange={(e) => setActiveChildId(e.target.value)}
              className="border border-gray-200 bg-gray-50 rounded-lg p-1.5 text-xs font-bold text-brand outline-none cursor-pointer"
            >
              {currentUser.childrenIds.map(id => {
                const matched = globalStudents.find(s => s.id === id);
                return <option key={id} value={id}>{matched ? matched.name : id} ({id})</option>;
              })}
            </select>
          </div>
        </div>
        {component}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-50 max-w-100% overflow-x-hidden">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} currentUser={currentUser} onLogout={() => { setIsAuthenticated(false); setCurrentUser(null); }} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar notifications={notifications} onClearNotifications={() => setNotifications([])} />
        
        <main className="p-6 bg-gray-50 flex-1 overflow-y-auto overflow-x-hidden relative">
          
          {/* VIEW SWITCH ACTIONS ROUTER GRID */}
          {currentView === 'Dashboard' && <Dashboard role={role} currentUser={currentUser} />}
          
          {currentView === 'User Management' && (
            <UserManagement 
              studentsList={globalStudents} setStudentsList={setGlobalStudents} 
              staffList={[]} parentsList={[]} 
            />
          )}

          {currentView === 'Attendance' && wrapParentScopeGuard("Attendance Matrix", "", 
            <AttendanceManagement 
              role={role} childId={activeChildId} 
              attendanceData={globalAttendance} setAttendanceData={setGlobalAttendance}
              onNotify={triggerGlobalUpdateEvent}
            />
          )}

          {currentView === 'Academic' && wrapParentScopeGuard("Academic Suite", "", 
            <AcademicManagement 
              role={role} childId={activeChildId} 
              classesList={[]} subjectsList={[]} timetableList={[]} 
              examsList={globalExams} setExamsList={setGlobalExams}
              onNotify={triggerGlobalUpdateEvent}
            />
          )}

          {currentView === 'Fees' && wrapParentScopeGuard("Financial Records", "", 
            <FeeManagement 
              role={role} childId={activeChildId} 
              paymentsList={globalPayments} setPaymentsList={setGlobalPayments}
              duesList={globalDues} setDuesList={setGlobalDues}
            />
          )}

          {currentView === 'Communication' && <CommunicationManagement />}
          {currentView === 'Reports' && <ReportManagement />}
          {currentView === 'Documents' && (<DocumentManagement role={role} childId={activeChildId} />)}
          {currentView === 'Settings' && <Settings />}
          {currentView === 'Approvals' && <ApprovalsManagement />}
          

          {/* =========================================================
              OUTBOUND SIMULATED SMTP REAL-TIME EMAIL TOAST BANNER
              ========================================================= */}
          {activeEmailAlert && (
            <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-gray-900 border border-gray-800 text-white rounded-xl shadow-2xl p-4 animate-in slide-in-from-bottom-5 fade-in duration-300 space-y-2 text-xs text-left">
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <span className="flex items-center gap-1.5 font-bold text-green-400"><Mail size={14} /> Outbound SMTP Dispatcher</span>
                <button onClick={() => setActiveEmailAlert(null)} className="text-white/40 hover:text-white cursor-pointer"><X size={14} /></button>
              </div>
              <div><span className="text-white/60 font-semibold">Recipient target:</span> <span className="font-mono text-green-300 font-bold">{activeEmailAlert.to}</span></div>
              <div><span className="text-white/60 font-semibold">Subject line:</span> <span className="font-bold text-white">{activeEmailAlert.subject}</span></div>
              <p className="bg-black/40 p-2 rounded border border-white/5 font-mono text-[11px] text-white/80 leading-relaxed">{activeEmailAlert.body}</p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}