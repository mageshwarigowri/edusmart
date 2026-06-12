import { useState } from 'react';
import { Download, Calendar, DollarSign, Pencil, Trash2 } from 'lucide-react';
import { mockFeeCategories } from '../data/mockUserData';

export default function FeeManagement({ role, childId, paymentsList, setPaymentsList, duesList, setDuesList }) {
  const [activeTab, setActiveTab] = useState('structure');
  const [searchQuery, setSearchQuery] = useState('');

  // FIXED: Safely resolve current student's text name string to evaluate matches correctly
  const studentNamesMap = { 'STU-24001': 'Liam Smith', 'STU-24002': 'Noah Johnson' };
  const targetStudentName = studentNamesMap[childId] || '';

  // Data isolation filtering rules mapping roles
  const filteredPayments = role === 'parent'
    ? paymentsList.filter(p => p.id === childId)
    : paymentsList.filter(p => p.student.toLowerCase().includes(searchQuery.toLowerCase()));

  const filteredDues = role === 'parent'
    ? duesList.filter(d => d.id === childId)
    : duesList.filter(d => d.student.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-6 text-left animate-in fade-in duration-150">
      <div className="flex justify-between items-center border-b border-gray-200">
        <div className="flex gap-4">
          {['structure', 'payments', 'dues'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`py-3 px-2 text-xs font-bold uppercase tracking-wider border-b-2 cursor-pointer transition-all ${activeTab === tab ? 'border-brand text-brand' : 'border-transparent text-gray-400'}`}>
              {tab === 'structure' ? 'Fee Structure' : tab === 'payments' ? 'Payment History' : 'Outstanding Dues'}
            </button>
          ))}
        </div>
      </div>

      {/* RENDER VIEW MODULE A: STRUCTURE CHARGES */}
      {activeTab === 'structure' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockFeeCategories.map((fee, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-gray-800 text-sm">{fee.name}</h4>
                  <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-500">{fee.period}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">{fee.grade}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-50 flex justify-between items-baseline">
                <span className="text-[10px] text-gray-400 font-semibold">Cost</span>
                <span className="text-xl font-black text-brand">{fee.amount}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RENDER VIEW MODULE B: TRANSACTIONS LIST */}
      {activeTab === 'payments' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-xs">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-bold uppercase">
                <th className="p-4">Student</th>
                <th className="p-4">Fee Type</th>
                <th className="p-4">Receipt</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {filteredPayments.map((row, idx) => (
                <tr key={idx}>
                  <td className="p-4 font-bold text-gray-900">{row.student}</td>
                  <td className="p-4">{row.type}</td>
                  <td className="p-4 font-mono text-gray-400">{row.receipt}</td>
                  <td className="p-4 font-black">{row.amount}</td>
                  <td className="p-4"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-50 text-green-700">{row.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* RENDER VIEW MODULE C: OUTSTANDING DUES */}
      {activeTab === 'dues' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-xs">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-bold uppercase">
                <th className="p-4">Student</th>
                <th className="p-4">Fee Type</th>
                <th className="p-4">Amount Balance</th>
                <th className="p-4">Timeline</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {filteredDues.map((row, idx) => (
                <tr key={idx}>
                  <td className="p-4 font-bold text-gray-900">{row.student}</td>
                  <td className="p-4">{row.type}</td>
                  <td className="p-4 font-black text-red-600">{row.amount}</td>
                  <td className="p-4 text-gray-400">{row.overdueDays}</td>
                  <td className="p-4"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700">{row.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}