import { useState } from 'react';
import { Megaphone, Radio, Plus, X, Save, Send, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { mockAnnouncements } from '../data/mockUserData';

export default function CommunicationManagement() {
  const [activeTab, setActiveTab] = useState('announcements'); // Toggle keys: announcements | broadcasts
  const [announcementsList, setAnnouncementsList] = useState(mockAnnouncements || []);
  
  // Announcement Form States
  const [isAnnoModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [newAnno, setNewAnno] = useState({ title: '', priority: 'Medium', content: '', target: 'Everyone' });

  // Broadcast Form States
  const [broadcastSubject, setBroadcastSubject] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [emailStatus, setEmailStatus] = useState({ type: '', message: '' }); // success | error | sending
  
  // =========================================================
  // 1. CONFIGURATION FOR ACTUALHeadless EMAIL DISPATCH
  // =========================================================
  // Sign up for a free account at https://www.emailjs.com/
  // Link your personal/test inbox, create a template, and paste your tokens here:
  const EMAILJS_PUBLIC_KEY = "Gtj6bmErgmI2KxSdV"; 
  const EMAILJS_SERVICE_ID = "service_y0re6ar"; 
  const EMAILJS_TEMPLATE_ID = "template_9lamect"; 

  const handleBroadcastSubmit = async (e) => {
    e.preventDefault();
    setEmailStatus({ type: 'sending', message: 'Initiating outbound SMTP handshake relay...' });

    // Fallback safeguard notice if keys haven't been replaced yet
    if (EMAILJS_PUBLIC_KEY === "YOUR_EMAILJS_PUBLIC_KEY") {
      // Simulate real fetch delay then log local action instructions
      setTimeout(() => {
        setEmailStatus({ 
          type: 'success', 
          message: 'Local Simulation Hook: Real email routing requires active EmailJS tokens inserted into the source file code configuration block!' 
        });
        setBroadcastSubject('');
        setBroadcastMessage('');
      }, 1200);
      return;
    }

    // Actual runtime JSON payload dispatched straight over the live web web-service endpoints
    const payload = {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: {
        to_email: 'mageshwarigowri@gmail.com',
        subject: broadcastSubject,
        message: broadcastMessage,
        origin_application: "EDUSMART Portal Framework"
      }
    };

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setEmailStatus({ type: 'success', message: 'Email successfully sent and delivered to mageshwarigowri@gmail.com!' });
        setBroadcastSubject('');
        setBroadcastMessage('');
      } else {
        const errText = await response.text();
        throw new Error(errText);
      }
    } catch (err) {
      setEmailStatus({ type: 'error', message: `Outbound relay failed: ${err.message}` });
    }
  };

  // =========================================================
  // 2. NEW ANNOUNCEMENT FORM SUBMISSION
  // =========================================================
  const handleCreateAnnouncement = (e) => {
    e.preventDefault();
    
    const createdRecord = {
      id: `ANN-${String(announcementsList.length + 1).padStart(2, '0')}`,
      title: newAnno.title,
      priority: newAnno.priority,
      status: "Published",
      content: newAnno.content,
      target: newAnno.target,
      meta: `${new Date().toISOString().slice(0, 10)} • By Administrative Team`,
      expiry: ""
    };

    setAnnouncementsList([createdRecord, ...announcementsList]);
    setIsAnnouncementModalOpen(false);
    setNewAnno({ title: '', priority: 'Medium', content: '', target: 'Everyone' });
  };

  return (
    <div className="space-y-6 text-left animate-in fade-in duration-150">
      
      {/* Top Main Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Communication Suite</h1>
          <p className="text-sm text-gray-500 mt-1">Broadcast direct digital network bulletins and dispatch urgent system email grids.</p>
        </div>
        
        {activeTab === 'announcements' && (
          <button 
            onClick={() => setIsAnnouncementModalOpen(true)}
            className="flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow-sm self-start sm:self-auto cursor-pointer"
          >
            <Plus size={16} /> New Announcement
          </button>
        )}
      </div>

      {/* FIXED: Segment Navigation Tabs Matrix with Notification Removed entirely */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('announcements')}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'announcements' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <Megaphone size={16} /> Notice Board Announcements
        </button>
        <button
          onClick={() => setActiveTab('broadcasts')}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'broadcasts' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <Radio size={16} /> Urgent Outbound Email Broadcasts
        </button>
      </div>

      {/* =========================================================
          SUB-VIEW TAB MODULE A: ANNOUNCEMENTS MANAGEMENT
          ========================================================= */}
      {activeTab === 'announcements' && (
        <div className="grid grid-cols-1 gap-4">
          {announcementsList.map((ann) => (
            <div key={ann.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-xs space-y-3 relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-brand/40"></div>
              
              <div className="flex justify-between items-start gap-4 flex-wrap">
                <div>
                  <h3 className="font-bold text-gray-900 text-base">{ann.title}</h3>
                  <span className="text-[10px] text-gray-400 font-medium mt-0.5 block">{ann.meta}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span className={`px-2 py-0.5 rounded border ${
                    ann.priority === 'High' ? 'bg-red-50 border-red-200 text-red-700' :
                    ann.priority === 'Medium' ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-gray-50 border-gray-200 text-gray-600'
                  }`}>
                    {ann.priority} Priority
                  </span>
                  <span className="bg-brand/10 text-brand px-2 py-0.5 rounded">{ann.target}</span>
                </div>
              </div>
              
              <p className="text-xs text-gray-600 font-medium leading-relaxed max-w-4xl">{ann.content}</p>
            </div>
          ))}

          {announcementsList.length === 0 && (
            <div className="p-8 text-center bg-white border border-gray-100 rounded-xl font-medium italic text-gray-400 text-xs">
              Notice board registry logs are currently clear.
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          SUB-VIEW TAB MODULE B: SYSTEM LIVE EMAIL BROADCAST
          ========================================================= */}
      {activeTab === 'broadcasts' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Outbound Email Input Form Interface Sheet Container */}
          <form 
            onSubmit={handleBroadcastSubmit}
            className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-xs space-y-4"
          >
            <div>
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Direct SMTP Mail Dispatch</h3>
              <p className="text-xs text-gray-400 mt-0.5">Dispatched packages target the single verification relay node.</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase text-gray-400 tracking-wider block">Target Recipient Address</label>
              <div className="flex items-center bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 cursor-not-allowed opacity-70">
                <Mail size={16} className="text-gray-400 shrink-0" />
                <span className="font-mono text-xs font-bold text-gray-700 ml-2">mageshwarigowri@gmail.com</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase text-gray-400 tracking-wider block">Subject Line</label>
              <input 
                required 
                type="text" 
                value={broadcastSubject}
                onChange={e => setBroadcastSubject(e.target.value)}
                placeholder="Eg Urgent: Adjusted Schedule Notice Term 1" 
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-xs transition-colors font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase text-gray-400 tracking-wider block">Email Body Message Content</label>
              <textarea 
                required 
                rows={6}
                value={broadcastMessage}
                onChange={e => setBroadcastMessage(e.target.value)}
                placeholder="Type the formal message body context packets here..." 
                className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none p-3 rounded-lg text-xs transition-colors leading-relaxed font-medium"
              ></textarea>
            </div>

            {/* Email Dispatch Status Feedback Prompt Banners */}
            {emailStatus.message && (
              <div className={`p-3 rounded-lg border flex items-start gap-2.5 text-xs font-semibold ${
                emailStatus.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
                emailStatus.type === 'error' ? 'bg-red-50 border-red-200 text-red-800' : 'bg-brand/5 border-brand/20 text-brand animate-pulse'
              }`}>
                {emailStatus.type === 'success' ? <CheckCircle2 size={16} className="text-green-600 shrink-0 mt-0.5" /> : <AlertCircle size={16} className="shrink-0 mt-0.5" />}
                <p className="leading-relaxed">{emailStatus.message}</p>
              </div>
            )}

            <div className="pt-2 border-t border-gray-50 flex justify-end">
              <button 
                type="submit" 
                disabled={emailStatus.type === 'sending'}
                className="flex items-center gap-2 bg-brand hover:bg-brand/90 disabled:bg-gray-400 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition-colors shadow-sm cursor-pointer"
              >
                <Send size={14} /> Send Live Broadcast Package
              </button>
            </div>
          </form>

          
        </div>
      )}

      {/* =========================================================
          FIXED: MODAL CONTAINER SHEET FOR CREATING NEW ANNOUNCEMENTS
          ========================================================= */}
      {isAnnoModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-base font-black text-gray-800 uppercase tracking-wide">Compose Board Announcement</h2>
              <button onClick={() => setIsAnnouncementModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><X size={18} /></button>
            </div>
            
            <form onSubmit={handleCreateAnnouncement} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Announcement Title</label>
                <input required type="text" value={newAnno.title} onChange={e => setNewAnno({...newAnno, title: e.target.value})} placeholder="Eg Campus Sports Meet Details" className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-xs transition-colors font-semibold" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Priority Weight</label>
                  <select value={newAnno.priority} onChange={e => setNewAnno({...newAnno, priority: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-xs outline-none cursor-pointer font-bold text-gray-700">
                    <option>Low</option><option>Medium</option><option>High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Target Segment</label>
                  <select value={newAnno.target} onChange={e => setNewAnno({...newAnno, target: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-xs outline-none cursor-pointer font-bold text-gray-700">
                    <option>Everyone</option><option>Parent</option><option>Staff</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Notice Bulletin Content</label>
                <textarea required rows={4} value={newAnno.content} onChange={e => setNewAnno({...newAnno, content: e.target.value})} placeholder="Type full message packet parameters..." className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none p-3 rounded-lg text-xs transition-colors leading-relaxed font-medium"></textarea>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-2 text-xs font-bold">
                <button type="button" onClick={() => setIsAnnouncementModalOpen(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand hover:bg-brand/90 text-white rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer"><Save size={14} /> Publish To Board</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}