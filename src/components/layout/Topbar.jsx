import { Search, Bell, Megaphone } from 'lucide-react';

export default function Topbar({ onNavigateToCommunication }) {
  return (
    <header className="bg-white h-16 px-6 border-b border-gray-200 flex items-center justify-between sticky top-0 z-10">
      {/* Universal Institutional Search Bar Container */}
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2 w-96">
        <Search className="text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search........" 
          className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-gray-400 text-gray-700"
        />
      </div>

      {/* Action Utilities Block */}
      <div className="flex items-center space-x-5">
        {/* New Announcement Action Trigger Link */}
        <button 
          onClick={onNavigateToCommunication}
          className="flex items-center text-sm font-semibold text-gray-600 hover:text-brand transition-colors cursor-pointer"
        >
          <Megaphone size={16} className="mr-2" />
          New Announcement
        </button>
        
        {/* Notification Alert System Bell Badge */}
        <button 
          onClick={onNavigateToCommunication}
          className="relative p-2 text-gray-400 hover:text-brand transition-colors cursor-pointer group"
        >
          <Bell size={20} className="group-hover:scale-105 transition-transform" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
        </button>
      </div>
    </header>
  );
}