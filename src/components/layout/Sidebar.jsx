import { 
  LayoutDashboard, Users, GraduationCap, CalendarCheck, 
  IndianRupee, MessageSquare, FileText, FolderOpen, 
  Settings, CheckSquare, LogOut 
} from 'lucide-react';
import logo from "../../assets/logo.png";

export default function Sidebar({ currentView, setCurrentView, currentUser, onLogout }) {
  
  // Define full structural navigation database arrays mapping role restrictions matrices
  const allMenuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, roles: ['admin', 'staff', 'parent', 'student'] },
    { name: 'User Management', icon: <Users size={20} />, roles: ['admin', 'staff'] },
    { name: 'Academic', icon: <GraduationCap size={20} />, roles: ['admin', 'staff', 'student'] },
    { name: 'Attendance', icon: <CalendarCheck size={20} />, roles: ['admin', 'staff', 'parent', 'student'] },
    { name: 'Fees', icon: <IndianRupee size={20} />, roles: ['admin', 'staff', 'parent'] },
    { name: 'Communication', icon: <MessageSquare size={20} />, roles: ['admin', 'staff', 'parent'] },
    { name: 'Reports', icon: <FileText size={20} />, roles: ['admin', 'staff'] },
    { name: 'Documents', icon: <FolderOpen size={20} />, roles: ['admin', 'staff', 'parent', 'student'] },
  ];

  const currentRole = currentUser?.role || 'student';

  // Filter authorization rules dynamically based on current user role string matching elements
  const visibleMenuItems = allMenuItems.filter(item => item.roles.includes(currentRole));

  // Initialize initial avatar initials
  const avatarInitials = currentUser?.name ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'US';

  return (
    <div className="w-64 bg-brand flex flex-col shrink-0 z-20 shadow-md text-white min-h-screen">
      
      {/* Brand Logo Header */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center font-bold text-sm">ES</div>
        <h5 className="text-2xl font-bold text-white tracking-wider">EDUSMART</h5>
      </div>
      
      {/* Dynamic Authorized Navigation Links Matrix */}
      <nav className="text-sm font-medium space-y-1 px-3 flex-1">
        {visibleMenuItems.map((item) => {
          const isCurrent = currentView === item.name;
          return (
            <a
              key={item.name}
              href="#"
              onClick={(e) => { e.preventDefault(); setCurrentView(item.name); }}
              className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                isCurrent 
                  ? 'bg-black/15 text-white font-semibold shadow-inner' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="mr-3 text-white/70">{item.icon}</span>
              {item.name}
            </a>
          );
        })}
      </nav>
      
      {/* Fixed Settings, Approvals and Profile Section */}
      <div className="border-t border-white/20 bg-brand pt-2">
        {/* Settings Guard (Only display for system Admin profiles) */}
        {currentRole === 'admin' && (
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); setCurrentView('Settings'); }}
            className={`flex items-center px-6 py-3 transition-colors text-sm font-medium ${
              currentView === 'Settings' ? 'bg-black/15 text-white font-semibold shadow-inner' : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Settings size={20} className="mr-3 text-white/70" />
            Settings
          </a>
        )}

        {/* Approvals Guard (Only visible to admin and staff profiles) */}
        {['admin', 'staff'].includes(currentRole) && (
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); setCurrentView('Approvals'); }}
            className={`flex items-center px-6 py-3 transition-colors text-sm font-medium ${
              currentView === 'Approvals' ? 'bg-black/15 text-white font-semibold shadow-inner' : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <CheckSquare size={20} className="mr-3 text-white/70" />
            Approvals
          </a>
        )}
        
        {/* Profile Identity Card and Sign-Out Button Trigger */}
        <div className="p-4 mx-4 my-4 bg-white/10 rounded-lg flex items-center justify-between border border-white/5">
          <div className="flex items-center min-w-0">
            <div className="w-8 h-8 rounded-full bg-white text-brand flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
              {avatarInitials}
            </div>
            <div className="ml-3 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{currentUser?.name || 'User Profile'}</p>
              <p className="text-xs text-white/70 capitalize tracking-wide">{currentRole}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            title="Sign out of system"
            className="text-white/60 hover:text-white transition-colors cursor-pointer p-1 rounded-md hover:bg-white/5"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

    </div>
  );
}