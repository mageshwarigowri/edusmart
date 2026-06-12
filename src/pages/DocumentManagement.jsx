import { useState } from 'react';
import { FileText, Download } from 'lucide-react';
import { mockAllDocuments } from '../data/mockUserData';

export default function DocumentManagement({ role, childId }) {
  // FIXED: Resolve current student's target name text dynamically to hide other students' files
  const studentNamesMap = { 'STU-24001': 'Liam Smith', 'STU-24002': 'Noah Johnson' };
  const targetChildName = studentNamesMap[childId] || 'Universal Template';

  // Filters out general files (school calendar) or child-specific certificates
  const visibleDocuments = role === 'parent'
    ? mockAllDocuments.filter(doc => doc.user === targetChildName || doc.user === 'All Students')
    : mockAllDocuments;

  return (
    <div className="space-y-6 text-left bg-white p-6 rounded-xl border border-gray-100 shadow-xs animate-in fade-in duration-150">
      <div>
        <h3 className="text-lg font-bold text-gray-800">Verified System Documents Repository</h3>
        <p className="text-xs text-gray-400 mt-0.5">Securely accessing certified digital school records.</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-100">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider">
              <th className="p-4">Document Title Name</th>
              <th className="p-4">Target Profile</th>
              <th className="p-4">File Size</th>
              <th className="p-4">Category</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
            {visibleDocuments.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/40 transition-colors">
                <td className="p-4 flex items-center gap-2 font-bold text-gray-900">
                  <FileText size={15} className="text-gray-400" />
                  {row.title}
                </td>
                <td className="p-4 text-gray-500">{row.user}</td>
                <td className="p-4 font-mono text-gray-400">{row.size}</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-bold text-[10px]">
                    {row.type}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <button onClick={() => alert(`Starting download bundle protocol for document packet: ${row.title}`)} className="text-brand hover:text-brand/80 transition-colors cursor-pointer p-1">
                    <Download size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}