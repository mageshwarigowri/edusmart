import { useState } from 'react';
import { ShieldCheck, Users, UserCheck, Lock, Mail, AlertCircle } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('staff');
  const [errorMessage, setErrorMessage] = useState('');

  const dummyProfiles = [
    { name: 'Bala Admin', email: 'admin@edusmart.com', password: 'admin123', role: 'admin' },
    { name: 'Sarah Teacher', email: 'teacher@edusmart.com', password: 'teacher123', role: 'staff' },
    { name: 'Robert Parent', email: 'parent@edusmart.com', password: 'parent123', role: 'parent', childrenIds: ['STU-24001', 'STU-24002'] }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    const matchedUser = dummyProfiles.find(
      user => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );

    if (matchedUser) {
      onLoginSuccess(matchedUser);
    } else {
      setErrorMessage('Invalid credentials. Review matching password formats below.');
    }
  };

  const handleQuickLogin = (targetRole) => {
    const profile = dummyProfiles.find(user => user.role === targetRole);
    if (profile) {
      setEmail(profile.email);
      setPassword(profile.password);
      setRole(targetRole === 'admin' ? 'admin' : targetRole);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-left animate-in fade-in duration-200">
      <div className="sm:mx-auto w-full max-w-md">
        <div className="flex justify-center items-center gap-3">
          <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">ES</div>
          <h2 className="text-3xl font-black text-gray-900 tracking-wider">EDUSMART</h2>
        </div>
        <p className="mt-2 text-center text-sm text-gray-500 font-medium">Institutional Login Workbench</p>
      </div>

      <div className="mt-8 sm:mx-auto w-full max-w-md">
        <div className="bg-white py-8 px-4 shadow-md rounded-xl border border-gray-100 sm:px-10 space-y-5">
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg flex items-center gap-2 text-xs font-semibold">
              <AlertCircle size={16} className="shrink-0" /> {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email Address</label>
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                <Mail size={16} className="text-gray-400" />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className="bg-transparent border-none outline-none ml-2 w-full text-sm text-gray-800 font-medium" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Password</label>
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                <Lock size={16} className="text-gray-400" />
                <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="bg-transparent border-none outline-none ml-2 w-full text-sm text-gray-800 font-mono" />
              </div>
            </div>
            <button type="submit" className="w-full bg-brand hover:bg-brand/90 text-white font-bold py-2.5 px-4 rounded-lg text-sm transition-all cursor-pointer shadow-sm">Sign In</button>
          </form>

          <div className="border-t border-gray-100 pt-4 bg-gray-50/50 -mx-4 -mb-8 px-4 pb-6 rounded-b-xl space-y-2">
            <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase mb-1"><ShieldCheck size={12} /> Presets</div>
            <div className="grid grid-cols-3 gap-2 text-[10px] font-black">
              <button onClick={() => handleQuickLogin('admin')} className="p-2 bg-gray-800 text-white rounded hover:bg-black cursor-pointer">Admin</button>
              <button onClick={() => handleQuickLogin('staff')} className="p-2 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded hover:bg-indigo-100 cursor-pointer">Teacher</button>
              <button onClick={() => handleQuickLogin('parent')} className="p-2 bg-amber-50 text-amber-700 border border-amber-100 rounded hover:bg-amber-100 cursor-pointer">Parent</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}