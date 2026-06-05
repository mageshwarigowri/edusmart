import { useState } from 'react';
import { School, ShieldCheck, CalendarDays, KeyRound, UploadCloud, Plus, Check, Save } from 'lucide-react';
import { mockSchoolProfile, mockAcademicYears, mockPermissionModules } from '../data/mockUserData';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile'); // Switches: profile | roles | academic | integration
  const [profile, setProfile] = useState(mockSchoolProfile);
  const [permissions, setPermissions] = useState(mockPermissionModules);
  const [years, setYears] = useState(mockAcademicYears);

  // Form states for API Integration panel
  const [stripeKeys, setStripeKeys] = useState({ secret: '••••••••••••••••••••••••', webhook: '••••••••••••••••' });
  const [razorpayKeys, setRazorpayKeys] = useState({ keyId: 'rzp_live_83910dkf', keySecret: '••••••••••••••••••••••••' });

  const tabs = [
    { id: 'profile', name: 'School Profile', icon: <School size={16} /> },
    { id: 'roles', name: 'Roles & permission', icon: <ShieldCheck size={16} /> },
    { id: 'academic', name: 'Academic Year', icon: <CalendarDays size={16} /> },
    { id: 'integration', name: 'Integration', icon: <KeyRound size={16} /> }
  ];

  // Helper function to toggle permissions checkbox grid array state
  const handlePermissionToggle = (modId, role) => {
    setPermissions(prev => prev.map(mod => 
      mod.id === modId ? { ...mod, [role]: !mod[role] } : mod
    ));
  };

  return (
    <div className="space-y-6 text-left">
      {/* Configuration Section Intro Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Configure school profile, permission and integration</p>
      </div>

      {/* Settings Subnavigation Navigation Tab controls matrix */}
      <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap">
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

      {/* =========================================================
          TAB MODULE 1: SCHOOL IDENTITY PROFILE CONTROL SHEET
          ========================================================= */}
      {activeTab === 'profile' && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm max-w-4xl space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pb-6 border-b border-gray-100">
            <div className="w-20 h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 gap-1 cursor-pointer hover:border-brand hover:text-brand transition-colors shrink-0">
              <UploadCloud size={20} />
              <span className="text-[10px] font-bold">Upload Logo</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800">School Emblem Image Logo</h3>
              <p className="text-xs text-gray-400 mt-1">PNG or JPG file configurations accepted. Max standard file size allocation limit 2MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">School Name</label>
              <input type="text" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-medium text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email Contact Address</label>
              <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-medium text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Phone Line Contact Number</label>
              <input type="text" value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-medium text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Official Institution Domain Website</label>
              <input type="text" value={profile.website} onChange={e => setProfile({...profile, website: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-medium text-gray-800" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Physical Address Location</label>
              <input type="text" value={profile.address} onChange={e => setProfile({...profile, address: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-medium text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Board / System Affiliation</label>
              <input type="text" value={profile.board} onChange={e => setProfile({...profile, board: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-medium text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Established Year Anchor</label>
              <input type="text" value={profile.established} onChange={e => setProfile({...profile, established: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-medium text-gray-800" />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button className="flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-bold px-5 py-2 rounded-lg text-sm transition-colors shadow-sm">
              <Save size={16} /> Save Changes
            </button>
          </div>
        </div>
      )}

      {/* =========================================================
          TAB MODULE 2: ROLES & MATRIX SYSTEM PERMISSIONS GRID
          ========================================================= */}
      {activeTab === 'roles' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto max-w-5xl">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">System Modules App Layers</th>
                <th className="px-6 py-4 text-center w-28">Admin</th>
                <th className="px-6 py-4 text-center w-28">Teacher</th>
                <th className="px-6 py-4 text-center w-28">Staff</th>
                <th className="px-6 py-4 text-center w-28">Parent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {permissions.map((mod) => (
                <tr key={mod.id} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-800">{mod.name}</td>
                  {['admin', 'teacher', 'staff', 'parent'].map((role) => (
                    <td key={role} className="px-6 py-4 text-center">
                      <label className="inline-flex items-center justify-center relative cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={mod[role]}
                          onChange={() => handlePermissionToggle(mod.id, role)}
                          className="sr-only peer"
                        />
                        <div className="w-5 h-5 bg-gray-100 border border-gray-300 rounded peer-checked:bg-brand peer-checked:border-brand transition-all flex items-center justify-center text-white peer-focus:ring-2 peer-focus:ring-brand/20">
                          <Check size={12} className="stroke-[3] scale-0 peer-checked:scale-100 transition-transform" />
                        </div>
                      </label>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* =========================================================
          TAB MODULE 3: ACADEMIC CALENDAR MANAGEMENT LIST SHEET
          ========================================================= */}
      {activeTab === 'academic' && (
        <div className="space-y-4 max-w-4xl">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Manage school academic year calendar</span>
            <button className="flex items-center gap-1.5 bg-brand hover:bg-brand/90 text-white font-semibold px-3 py-1.5 rounded-lg text-xs transition-colors shadow-sm">
              <Plus size={14} /> Add Year
            </button>
          </div>

          <div className="space-y-3">
            {years.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-800 text-base">{item.year} Identity Profile</h3>
                  <p className="text-xs font-mono text-gray-400">{item.duration}</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                  item.status === 'Current' 
                    ? 'bg-green-50 border-green-200 text-green-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-500'
                }`}>
                  • {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================
          TAB MODULE 4: PAYMENT INTERACTION GATEWAY INTEGRATIONS
          ========================================================= */}
      {activeTab === 'integration' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {/* STRIPE PAYMENT API FORM BLOCK */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-gray-50 pb-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-black text-xl tracking-tighter">S</div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base">Stripe</h3>
                  <p className="text-xs text-gray-400">Accept online fee payments via international credit cards</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Secret Key</label>
                  <input type="password" value={stripeKeys.secret} onChange={e => setStripeKeys({...stripeKeys, secret: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-1.5 rounded-lg text-xs transition-colors font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">WebHook Secret Endpoint</label>
                  <input type="password" value={stripeKeys.webhook} onChange={e => setStripeKeys({...stripeKeys, webhook: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-1.5 rounded-lg text-xs transition-colors font-mono" />
                </div>
              </div>
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg text-xs transition-colors shadow-sm">
              Save Stripe Configuration
            </button>
          </div>

          {/* RAZORPAY PAYMENT API FORM BLOCK */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-gray-50 pb-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-black text-xl tracking-tighter">R</div>
                <div>
                  <h3 className="font-bold text-gray-800 text-base">Razorpay</h3>
                  <p className="text-xs text-gray-400">Indian optimized transaction processing ecosystem gateway for fees collect</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Key ID</label>
                  <input type="text" value={razorpayKeys.keyId} onChange={e => setRazorpayKeys({...razorpayKeys, keyId: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-1.5 rounded-lg text-xs transition-colors font-mono text-gray-700" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Key Secret Key</label>
                  <input type="password" value={razorpayKeys.keySecret} onChange={e => setRazorpayKeys({...razorpayKeys, keySecret: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-1.5 rounded-lg text-xs transition-colors font-mono" />
                </div>
              </div>
            </div>

            <button className="w-full bg-brand hover:bg-brand/90 text-white font-bold py-2 rounded-lg text-xs transition-colors shadow-sm">
              Save Razorpay Configuration
            </button>
          </div>
        </div>
      )}
    </div>
  );
}