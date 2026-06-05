import { useState } from 'react';
import { Search, Download, FileText, Award, Layers, FolderOpen, FileUp, MoreVertical } from 'lucide-react';
import { mockDocumentMetrics, mockAllDocuments, mockCertificateCards } from '../data/mockUserData';

export default function DocumentManagement() {
  const [activeTab, setActiveTab] = useState('all'); // Tabs: all | records | certificates
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');

  const tabs = [
    { id: 'all', name: 'All documents' },
    { id: 'records', name: 'Student records' },
    { id: 'certificates', name: 'Certificates' }
  ];

  // Filtering implementation logic based on active selection tab and inputs
  const filteredDocuments = mockAllDocuments.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || doc.category === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6 text-left">
      {/* Title Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Documents</h1>
          <p className="text-sm text-gray-500 mt-1">Manage students records, certificates and uploaded files</p>
        </div>
        <button className="flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow-sm self-start sm:self-auto">
          <FileUp size={16} /> Upload Document
        </button>
      </div>

      {/* Overview Analytics Counter Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-brand-light text-brand rounded-lg flex items-center justify-center shrink-0"><Layers size={20} /></div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{mockDocumentMetrics.totalDocs}</h3>
            <p className="text-xs text-gray-400 font-medium">Total Documents</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shrink-0"><Award size={20} /></div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{mockDocumentMetrics.certificates}</h3>
            <p className="text-xs text-gray-400 font-medium">Total Certificates</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center shrink-0"><FileText size={18} /></div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{mockDocumentMetrics.studentRecords}</h3>
            <p className="text-xs text-gray-400 font-medium">Students Records</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-gray-50 text-gray-500 rounded-lg flex items-center justify-center shrink-0"><FolderOpen size={18} /></div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{mockDocumentMetrics.otherFiles}</h3>
            <p className="text-xs text-gray-400 font-medium">Other files</p>
          </div>
        </div>
      </div>

      {/* Interactive Content View Control Sub-tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearchQuery(''); }}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === tab.id ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Control Configuration Filtering Utility Bar Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-full md:w-80">
          <Search className="text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Student or roll no..."
            className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-gray-400 text-gray-700"
          />
        </div>

        <div className="flex items-center gap-3 self-end md:self-auto">
          <select 
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 font-medium outline-none"
          >
            <option>All Types</option>
            <option>Report Card</option>
            <option>ID Card</option>
            <option>Certificates</option>
          </select>
          
          <button className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-600 font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm">
            <Download size={16} /> Export Excel
          </button>
        </div>
      </div>

      {/* DYNAMIC LAYOUT SUB-VIEW COMPONENT SWITCH RENDERS */}

      {/* SUB-VIEW OPTION A: RENDER CERTIFICATE GRID CARDS LAYOUT */}
      {activeTab === 'certificates' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCertificateCards.map((cert) => (
            <div key={cert.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group relative">
              <div>
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded ${
                    cert.badge === 'Merit' ? 'bg-amber-50 border border-amber-200 text-amber-700' :
                    cert.badge === 'Completion' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-blue-50 border border-blue-200 text-blue-700'
                  }`}>
                    {cert.badge}
                  </span>
                  <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={16} /></button>
                </div>
                <h3 className="font-bold text-gray-800 text-base mt-3 group-hover:text-brand transition-colors">{cert.title}</h3>
                <p className="text-sm font-semibold text-gray-600 mt-1">{cert.student}</p>
              </div>
              <div className="mt-6 border-t border-gray-50 pt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Issued: {cert.date}</span>
                <button className="flex items-center gap-1.5 text-xs font-bold text-brand bg-brand-light px-3 py-1.5 rounded-lg transition-colors hover:bg-brand hover:text-white">
                  <Download size={12} /> Download Certificate
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* SUB-VIEW OPTION B: RENDER ALL DOCUMENTS / RECORDS LIST VIEW */
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">Document Title</th>
                <th className="px-6 py-4">Student/Target</th>
                <th className="px-6 py-4">Uploaded Date</th>
                <th className="px-6 py-4">File Size</th>
                <th className="px-6 py-4">Uploaded By</th>
                <th className="px-6 py-4">Category Type</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredDocuments.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900 flex items-center gap-2">
                    <FileText size={16} className="text-gray-400 shrink-0" />
                    <span className="truncate max-w-xs">{row.title}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{row.user}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{row.date}</td>
                  <td className="px-6 py-4 text-xs font-mono text-gray-500">{row.size}</td>
                  <td className="px-6 py-4 text-xs font-medium text-gray-600">{row.author}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-xs font-semibold border border-gray-200">
                      {row.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-gray-400 hover:text-brand p-1 transition-colors">
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredDocuments.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400 font-medium italic bg-gray-50/10">
                    No matching file records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}