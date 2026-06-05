import { 
  LayoutDashboard, Users, GraduationCap, CalendarCheck, 
  IndianRupee, MessageSquare, FileText, FolderOpen, 
  Settings, CheckSquare, LogOut 
} from 'lucide-react';
import logo from "../../assets/logo.png";

export default function Sidebar({ currentView, setCurrentView }) {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'User Management', icon: <Users size={20} /> },
    { name: 'Academic', icon: <GraduationCap size={20} /> },
    { name: 'Attendance', icon: <CalendarCheck size={20} /> },
    { name: 'Fees', icon: <IndianRupee size={20} /> },
    { name: 'Communication', icon: <MessageSquare size={20} /> },
    { name: 'Reports', icon: <FileText size={20} /> },
    { name: 'Documents', icon: <FolderOpen size={20} /> },
  ];

  return (
    <div className="w-64 bg-brand flex flex-col shrink-0 z-20 shadow-md text-white min-h-screen">
      
      {/* Brand Logo */}
      <div className="p-6 flex items-center gap-3">
        <img 
          src={logo} 
          alt="EDUSMART Logo" 
          className="w-8 h-8 object-contain" 
        />
        <h5 className="text-2xl font-bold text-white tracking-wider">EDUSMART</h5>
      </div>
      
      {/* Navigation Menu Links */}
      <nav className="text-sm font-medium space-y-1 px-3">
        {menuItems.map((item) => {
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
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </a>
          );
        })}
      </nav>
      
      {/* Settings, Approvals and Profile Section */}
      <div className="mt-auto border-t border-white/20 bg-brand pt-2">
        {/* Settings Action Link Node */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); setCurrentView('Settings'); }}
          className={`flex items-center px-6 py-3 transition-colors text-sm font-medium ${
            currentView === 'Settings'
              ? 'bg-black/15 text-white font-semibold shadow-inner'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Settings size={20} className="mr-3" />
          Settings
        </a>

        {/* Approvals Action Link Node */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); setCurrentView('Approvals'); }}
          className={`flex items-center px-6 py-3 transition-colors text-sm font-medium ${
            currentView === 'Approvals'
              ? 'bg-black/15 text-white font-semibold shadow-inner'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
        >
          <CheckSquare size={20} className="mr-3" />
          Approvals
        </a>
        
        {/* Profile User Card component */}
        <div className="p-4 mx-4 my-4 bg-white/10 rounded-lg flex items-center justify-between border border-white/5">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-white text-brand flex items-center justify-center font-bold text-sm">
              SJ
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">Sarah Johnson</p>
              <p className="text-xs text-white/70">Teacher</p>
            </div>
          </div>
          <button className="text-white/60 hover:text-white transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </div>

    </div>
  );
}