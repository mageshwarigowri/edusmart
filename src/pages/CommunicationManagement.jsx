import { useState } from 'react';
import { Megaphone, Bell, Radio, Mail, MessageSquare, Send, CheckCircle, Calendar, Clock, Sparkles, CreditCard } from 'lucide-react';
import { mockAnnouncements, mockNotifications } from '../data/mockUserData';

export default function CommunicationManagement() {
  const [activeTab, setActiveTab] = useState('announcements'); // Toggle keys: announcements | notifications | broadcast
  const [selectedChannel, setSelectedChannel] = useState('email'); // Toggle keys: email | sms | multi
  const [recipientGroup, setRecipientGroup] = useState('All Students');

  const tabs = [
    { id: 'announcements', name: 'Announcements', icon: <Megaphone size={16} /> },
    { id: 'notifications', name: 'Notifications', icon: <Bell size={16} /> },
    { id: 'broadcast', name: 'Send Broadcast', icon: <Radio size={16} /> }
  ];

  const recipientGroups = [
    { name: 'All Students', count: 512 },
    { name: 'All Parents', count: 248 },
    { name: 'All Staff', count: 47 },
    { name: 'Specific class', count: 32 }
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Title Context Layout Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Communication</h1>
          <p className="text-sm text-gray-500 mt-1">Announcements, notifications and broadcasts</p>
        </div>
        <button className="flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow-sm self-start sm:self-auto">
          <Megaphone size={16} /> + New Announcement
        </button>
      </div>

      {/* Navigation Sub-Menu Tab Matrices */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === tab.id ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.icon}
            {tab.name}
          </button>
        ))}
      </div>

      {/* DYNAMIC CONTEXT BLOCK ROUTING CODES */}

      {/* MODULE 1: ANNOUNCEMENTS COMPONENT VIEW */}
      {activeTab === 'announcements' && (
        <div className="space-y-4">
          {mockAnnouncements.map((ann) => (
            <div key={ann.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-gray-900 text-base">{ann.title}</h3>
                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                      ann.priority === 'High' ? 'bg-red-50 text-red-700 border border-red-100' :
                      ann.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-blue-50 text-blue-700 border border-blue-100'
                    }`}>
                      {ann.priority}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-100">
                      {ann.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed max-w-4xl">{ann.content}</p>
                </div>
              </div>
              <div className="mt-4 border-t border-gray-50 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-gray-400">
                <div className="flex items-center gap-4">
                  <span className="bg-gray-100 px-2 py-1 rounded text-gray-600 text-[11px]">Target: <span className="font-bold text-gray-800">{ann.target}</span></span>
                  <span>{ann.meta}</span>
                </div>
                {ann.expiry && <span className="text-red-500 font-semibold flex items-center gap-1"><Clock size={12} /> {ann.expiry}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODULE 2: NOTIFICATIONS TIMELINE SCHEDULER VIEW */}
      {activeTab === 'notifications' && (
        <div className="space-y-6 max-w-4xl">
          {mockNotifications.map((group, idx) => (
            <div key={idx} className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1">{group.timeframe}</h2>
              <div className="space-y-2">
                {group.alerts.map((alert) => (
                  <div key={alert.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-start gap-3.5">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        alert.type === 'fee' ? 'bg-red-50 text-red-600' :
                        alert.type === 'attendance' ? 'bg-amber-50 text-amber-600' :
                        alert.type === 'admission' ? 'bg-green-50 text-green-600' : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        {alert.type === 'fee' ? <CreditCard size={16} /> : alert.type === 'attendance' ? <Clock size={16} /> : <Bell size={16} />}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm">{alert.title}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{alert.desc}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded tracking-tight shrink-0">{alert.time}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODULE 3: SEND BROADCAST COMPONENT WORKSPACE ENGINE */}
      {activeTab === 'broadcast' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main Entry Message Input Form Panel Sheet */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 text-base">Broadcast Channel</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                <button
                  onClick={() => setSelectedChannel('email')}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedChannel === 'email' ? 'border-brand bg-brand-light/40 ring-1 ring-brand' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Mail className={selectedChannel === 'email' ? 'text-brand' : 'text-gray-400'} size={20} />
                  <h4 className="font-bold text-gray-800 text-sm mt-2">Email</h4>
                  <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">Send rich HTML email to selected groups.</p>
                </button>
                <button
                  onClick={() => setSelectedChannel('sms')}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedChannel === 'sms' ? 'border-brand bg-brand-light/40 ring-1 ring-brand' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <MessageSquare className={selectedChannel === 'sms' ? 'text-brand' : 'text-gray-400'} size={20} />
                  <h4 className="font-bold text-gray-800 text-sm mt-2">SMS</h4>
                  <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">Send SMS to registered phone numbers.</p>
                </button>
                <button
                  onClick={() => setSelectedChannel('multi')}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedChannel === 'multi' ? 'border-brand bg-brand-light/40 ring-1 ring-brand' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Sparkles className={selectedChannel === 'multi' ? 'text-brand' : 'text-gray-400'} size={20} />
                  <h4 className="font-bold text-gray-800 text-sm mt-2">Email & SMS</h4>
                  <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">Multi channel broadcast to maximum reach.</p>
                </button>
              </div>
            </div>

            {/* Recipient Dynamic Selection Form Stack Matrix */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">Recipient Group</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {recipientGroups.map((group) => (
                  <button
                    key={group.name}
                    type="button"
                    onClick={() => setRecipientGroup(group.name)}
                    className={`p-2.5 rounded-lg border text-xs font-semibold text-center transition-all ${
                      recipientGroup === group.name
                        ? 'bg-brand text-white border-brand shadow-sm'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div>{group.name}</div>
                    <div className={`text-[10px] font-bold mt-0.5 ${recipientGroup === group.name ? 'text-white/80' : 'text-gray-400'}`}>
                      | {group.count}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Content Field Form Matrix Containers */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1.5">Subject</label>
                <input
                  type="text"
                  placeholder="Eg Term 2 Fee Reminder"
                  className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1.5">Message</label>
                <textarea
                  rows={5}
                  placeholder="Write your message.........."
                  className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors resize-none"
                />
              </div>
            </div>

            {/* Execution Transmission Trigger Control */}
            <button className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand/90 text-white font-bold py-2.5 rounded-lg text-sm transition-colors shadow-sm">
              <Send size={14} /> Send Broadcast
            </button>
          </div>

          {/* Right Floating Context Summary Logs Panel Column */}
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2 border-b border-gray-50 pb-3">
                <Radio size={16} className="text-brand" /> Stats Broadcast
              </h3>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-gray-50/70 p-3 rounded-lg border border-gray-100">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">Recipients</div>
                  <div className="text-xl font-black text-gray-800 mt-0.5">512+</div>
                </div>
                <div className="bg-gray-50/70 p-3 rounded-lg border border-gray-100">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">Email</div>
                  <div className="text-xl font-black text-gray-800 mt-0.5">3</div>
                </div>
                <div className="bg-gray-50/70 p-3 rounded-lg border border-gray-100">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">SMS</div>
                  <div className="text-xl font-black text-gray-800 mt-0.5">1</div>
                </div>
                <div className="bg-gray-50/70 p-3 rounded-lg border border-gray-100">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">Total Sent</div>
                  <div className="text-xl font-black text-brand mt-0.5">807</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}