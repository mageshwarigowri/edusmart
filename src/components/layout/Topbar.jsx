import { useState } from 'react';
import { Bell, Clock, Check } from 'lucide-react';

export default function Topbar({ notifications, onClearNotifications }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white h-16 px-6 border-b border-gray-200 flex items-center justify-end sticky top-0 z-40">
      <div className="relative">
        {/* Notification Bell Badge Trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="relative p-2 text-gray-400 hover:text-brand transition-colors cursor-pointer group"
        >
          <Bell size={22} className="group-hover:rotate-12 transition-transform" />
          {notifications.length > 0 && (
            <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-red-500 rounded-full ring-2 ring-white text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
              {notifications.length}
            </span>
          )}
        </button>

        {/* Dropdown Menu Overlay */}
        {isOpen && (
          <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-3 duration-150 text-left">
            <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">Live Stream Feed</span>
              {notifications.length > 0 && (
                <button 
                  onClick={() => { onClearNotifications(); setIsOpen(false); }}
                  className="text-[10px] font-bold text-brand hover:underline cursor-pointer flex items-center gap-0.5"
                >
                  <Check size={12} /> Clear all
                </button>
              )}
            </div>

            <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
              {notifications.map((notif) => (
                <div key={notif.id} className="p-3.5 hover:bg-gray-50/50 transition-colors space-y-1">
                  <p className="text-xs font-semibold text-gray-700 leading-relaxed">{notif.text}</p>
                  <span className="text-[10px] font-medium text-gray-400 flex items-center gap-1">
                    <Clock size={10} /> {notif.time}
                  </span>
                </div>
              ))}

              {notifications.length === 0 && (
                <div className="py-8 text-center text-xs text-gray-400 font-medium italic">
                  No unread notifications available.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}