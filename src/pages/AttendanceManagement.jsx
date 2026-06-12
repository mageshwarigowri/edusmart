import { useState } from 'react';
import { Search, Calendar } from 'lucide-react';

export default function AttendanceManagement({ role, childId, attendanceData, setAttendanceData, onNotify }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-04-14');

  // FIXED: Parents filter strictly matches the active dropdown child selection ID
  const visibleAttendance = role === 'parent' 
    ? attendanceData.filter(item => item.id === childId)
    : attendanceData.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleStatusChange = (id, targetName, status) => {
    setAttendanceData(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    if (onNotify) {
      onNotify(id, `Attendance status updated to [${status}]`);
    }
  };

  return (
    <div className="space-y-6 text-left bg-white p-6 rounded-xl border border-gray-100 shadow-xs animate-in fade-in duration-150">
      <div>
        <h3 className="text-lg font-bold text-gray-800">Attendance Registry Ledger</h3>
        <p className="text-xs text-gray-400 mt-0.5">Tracking daily student timestamps and records.</p>
      </div>

      {role !== 'parent' && (
        <div className="flex bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 max-w-sm">
          <Search className="text-gray-400" size={18} />
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search records..." className="bg-transparent border-none outline-none ml-2 text-sm w-full" />
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-100">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 font-bold uppercase tracking-wider">
              <th className="p-4">Student Profile</th>
              <th className="p-4">Class</th>
              <th className="p-4">Status Value</th>
              <th className="p-4">Remarks Log</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
            {visibleAttendance.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/40 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-gray-900">{row.name}</div>
                  <div className="text-[10px] text-gray-400 font-mono">{row.id}</div>
                </td>
                <td className="p-4">{row.class}</td>
                <td className="p-4">
                  {role === 'parent' ? (
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      row.status === 'Present' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                      {row.status}
                    </span>
                  ) : (
                    <div className="flex gap-1">
                      {['Present', 'Absent', 'Late'].map(st => (
                        <button key={st} onClick={() => handleStatusChange(row.id, row.name, st)} className={`px-2 py-1 rounded text-[10px] cursor-pointer font-bold border ${row.status === st ? 'bg-brand text-white border-brand' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>{st}</button>
                      ))}
                    </div>
                  )}
                </td>
                <td className="p-4 text-gray-400 italic">{row.remarks || 'On Track'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}