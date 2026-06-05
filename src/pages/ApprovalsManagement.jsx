import { useState } from 'react';
import { Search, CheckCircle, Clock, XCircle, Check, X, FileText } from 'lucide-react';
import { mockApprovalsData } from '../data/mockUserData';

export default function ApprovalsManagement() {
  const [activeTab, setActiveTab] = useState('all'); // Tabs: all | pending
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [requestsList, setRequestsList] = useState(mockApprovalsData.requests);

  // Dynamic Metrics Recalculations
  const pendingCount = requestsList.filter(r => r.status === 'Pending').length;
  const approvedCount = requestsList.filter(r => r.status === 'Approved').length;
  const rejectedCount = requestsList.filter(r => r.status === 'Rejected').length;

  // Handler for dynamic interactive approval state transformations
  const handleAction = (id, newStatus) => {
    setRequestsList(prev => prev.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
  };

  // Filter implementation mechanics matching prototype interface rules
  const filteredRequests = requestsList.filter(req => {
    const matchesSearch = req.requester.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || req.status === 'Pending';
    const matchesStatusSelect = statusFilter === 'All Status' || req.status === statusFilter;
    
    return matchesSearch && matchesTab && matchesStatusSelect;
  });

  return (
    <div className="space-y-6 text-left">
      {/* Upper Title Description Context Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Approvals</h1>
        <p className="text-sm text-gray-500 mt-1">Review and manage staff leaves, admissions, and institutional requests</p>
      </div>

      {/* Analytics Summary Counters Matrix Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Approve this week</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-1">{approvedCount}</h3>
            <span className="text-[11px] text-green-600 font-bold mt-1 block">{mockApprovalsData.metrics.approvedThisWeek.trend}</span>
          </div>
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center"><CheckCircle size={22} /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Pending review</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-1">{pendingCount}</h3>
            <span className="text-[11px] text-brand font-bold mt-1 block">{mockApprovalsData.metrics.pendingReview.trend}</span>
          </div>
          <div className="w-12 h-12 bg-brand-light text-brand rounded-xl flex items-center justify-center"><Clock size={22} /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Rejected this week</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-1">{rejectedCount}</h3>
            <span className="text-[11px] text-red-500 font-bold mt-1 block">{mockApprovalsData.metrics.rejectedThisWeek.trend}</span>
          </div>
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center"><XCircle size={22} /></div>
        </div>
      </div>

      {/* Internal List Mode Switch Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => { setActiveTab('all'); setStatusFilter('All Status'); }}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'all' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          All Request
        </button>
        <button
          onClick={() => { setActiveTab('pending'); setStatusFilter('Pending'); }}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'pending' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Pending
        </button>
      </div>

      {/* Search Input Filter Ribbon Interface */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-full md:w-80">
          <Search className="text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Student or roll no......"
            className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-gray-400 text-gray-700"
          />
        </div>

        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          disabled={activeTab === 'pending'}
          className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 font-medium outline-none self-end md:self-auto min-w-[140px]"
        >
          <option>All Status</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
      </div>

      {/* Dynamic Approvals Feed Card Matrix List layout */}
      <div className="space-y-4 max-w-4xl">
        {filteredRequests.map((req) => (
          <div 
            key={req.id} 
            className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow relative"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-gray-900 text-base">{req.requester}</span>
                <span className="text-xs text-gray-400 font-medium">• {req.role}</span>
                <span className="text-xs text-gray-400 font-medium">| {req.type}</span>
                <span className="text-xs text-gray-400 font-mono">({req.date})</span>
              </div>
              <p className="text-sm text-gray-600 font-medium flex items-center gap-2">
                <FileText size={16} className="text-gray-400" />
                {req.details}
              </p>
            </div>

            {/* Context Operations Button Action Toggle Group */}
            <div className="flex items-center gap-3 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-50 justify-between sm:justify-end">
              <span className={`text-xs font-bold px-3 py-1 rounded-full border tracking-wide h-fit ${
                req.status === 'Approved' ? 'bg-green-50 border-green-200 text-green-700' :
                req.status === 'Rejected' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-amber-50 border-amber-200 text-amber-700'
              }`}>
                {req.status}
              </span>

              {req.status === 'Pending' && (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleAction(req.id, 'Approved')}
                    className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs rounded-lg transition-colors shadow-sm"
                  >
                    <Check size={14} /> Approve
                  </button>
                  <button 
                    onClick={() => handleAction(req.id, 'Rejected')}
                    className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-red-50 border border-red-200 text-red-600 font-bold text-xs rounded-lg transition-colors shadow-sm"
                  >
                    <X size={14} /> Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-100 shadow-sm text-gray-400 text-sm italic">
            No matching approval request items found.
          </div>
        )}
      </div>
    </div>
  );
}