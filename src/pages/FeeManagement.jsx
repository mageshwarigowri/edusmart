import { useState } from 'react';
import { Search, Download, CreditCard, AlertCircle, Calendar, DollarSign, X, Save, Pencil, Trash2 } from 'lucide-react';
import { mockFeeCategories, mockFeePayments, mockPendingDues } from '../data/mockUserData';

export default function FeeManagement() {
  const [activeTab, setActiveTab] = useState('structure'); // Switch keys: structure | payments | dues
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Reactive Data State Repositories
  const [categoriesList, setCategoriesList] = useState(mockFeeCategories);
  const [paymentsList, setPaymentsList] = useState(mockFeePayments);
  const [duesList, setDuesList] = useState(mockPendingDues);

  // 2. Dropdown Allocation Filtering States
  const [selectedFeeType, setSelectedFeeType] = useState('All Types');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('All Methods');
  const [selectedDuesStatus, setSelectedDuesStatus] = useState('All Status');

  // 3. Edit Functionality Management States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const tabs = [
    { id: 'structure', name: 'Fee Structure' },
    { id: 'payments', name: 'Payments' },
    { id: 'dues', name: 'Pending Dues' }
  ];

  // 4. Live Metrics Calculations Derived Dynamically From States
  const calculateMetrics = () => {
    const totalCollected = paymentsList
      .filter(p => p.status === 'Paid')
      .reduce((sum, p) => sum + Number(p.amount.replace(/[^0-9]/g, '')), 0);

    const pendingPartial = duesList
      .filter(d => d.status === 'Pending')
      .reduce((sum, d) => sum + Number(d.amount.replace(/[^0-9]/g, '')), 0);

    const totalOverdue = duesList
      .filter(d => d.status === 'Overdue')
      .reduce((sum, d) => sum + Number(d.amount.replace(/[^0-9]/g, '')), 0);

    return {
      collected: totalCollected.toLocaleString(),
      pending: pendingPartial.toLocaleString(),
      overdue: totalOverdue.toLocaleString()
    };
  };

  const metrics = calculateMetrics();

  // 5. Active View Live Data Compilers Matching Selection Criteria
  const filteredCategories = categoriesList.filter(fee => 
    fee.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    fee.grade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPayments = paymentsList.filter(p => {
    const matchesSearch = p.student.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedFeeType === 'All Types' || p.type === selectedFeeType;
    const matchesMethod = selectedPaymentMethod === 'All Methods' || p.method === selectedPaymentMethod;
    return matchesSearch && matchesType && matchesMethod;
  });

  const filteredDues = duesList.filter(d => {
    const matchesSearch = d.student.toLowerCase().includes(searchQuery.toLowerCase()) || d.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedFeeType === 'All Types' || d.type === selectedFeeType;
    const matchesStatus = selectedDuesStatus === 'All Status' || d.status === selectedDuesStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // 6. Core Row Deletion Handlers
  const handleDeleteItem = (id, extraContext = null) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    if (activeTab === 'structure') {
      // Structure uses composite key indexing
      setCategoriesList(prev => prev.filter((_, idx) => idx !== id));
    } else if (activeTab === 'payments') {
      setPaymentsList(prev => prev.filter((_, idx) => idx !== id));
    } else if (activeTab === 'dues') {
      setDuesList(prev => prev.filter((_, idx) => idx !== id));
    }
  };

  // 7. Core Edit Trigger Initializers
  const handleEditClick = (item, index) => {
    setEditingItem({ ...item, targetIndex: index });
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();

    if (activeTab === 'structure') {
      setCategoriesList(prev => prev.map((item, idx) => idx === editingItem.targetIndex ? editingItem : item));
    } else if (activeTab === 'payments') {
      setPaymentsList(prev => prev.map((item, idx) => idx === editingItem.targetIndex ? editingItem : item));
    } else if (activeTab === 'dues') {
      setDuesList(prev => prev.map((item, idx) => idx === editingItem.targetIndex ? editingItem : item));
    }

    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  // 8. Complete Functional Excel / CSV Export Engine
  const handleExportCSV = () => {
    let csvRows = [];
    
    if (activeTab === 'structure') {
      csvRows.push(["Fee Category Name", "Grade Allocation", "Standard Charge", "Billing Period"]);
      filteredCategories.forEach(c => csvRows.push([c.name, c.grade, c.amount, c.period]));
    } else if (activeTab === 'payments') {
      csvRows.push(["Student ID", "Student Name", "Grade & Section", "Fee Type", "Receipt No.", "Amount", "Paid Date", "Status", "Method"]);
      filteredPayments.forEach(p => csvRows.push([p.id, p.student, p.grade, p.type, p.receipt, p.amount, p.date, p.status, p.method]));
    } else {
      csvRows.push(["Student ID", "Student Name", "Grade & Section", "Fee Type", "Due Amount", "Days Overdue", "Due Date", "Status"]);
      filteredDues.forEach(d => csvRows.push([d.id, d.student, d.grade, d.type, d.amount, d.overdueDays, d.date, d.status]));
    }

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvRows.map(rowArray => rowArray.map(val => `"${String(val).replace(/"/g, '""')}"`).join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab}_financial_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Page Title Context Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Fee Management</h1>
        <p className="text-sm text-gray-500 mt-1">Track fees structure, payments and pending.</p>
      </div>

      {/* Primary Metrics Total Indicators Grid Block */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Collected</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">${metrics.collected}</h3>
          </div>
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center"><DollarSign size={22} /></div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Pending/Partial</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">${metrics.pending}</h3>
          </div>
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center"><AlertCircle size={22} /></div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Overdue</p>
            <h3 className="text-2xl font-bold text-red-600 mt-1">${metrics.overdue}</h3>
          </div>
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center"><CreditCard size={22} /></div>
        </div>
      </div>

      {/* Internal View Control Mode Shift Tabs */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearchQuery(''); setSelectedFeeType('All Types'); setSelectedPaymentMethod('All Methods'); setSelectedDuesStatus('All Status'); }}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === tab.id ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Interaction Utility Controls Bar Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-full md:w-80">
          <Search className="text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'structure' ? "Search by structure name..." : "Search Student or roll no..."}
            className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-gray-400 text-gray-700"
          />
        </div>

        {/* REFACTORED CONDITIONAL FILTER DROPDOWNS ROW MATRIX */}
        <div className="flex items-center gap-3 self-end md:self-auto flex-wrap">
          {activeTab !== 'structure' && (
            <select value={selectedFeeType} onChange={(e) => setSelectedFeeType(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 font-medium outline-none cursor-pointer">
              <option>All Types</option><option>Tuition</option><option>Transport</option><option>Exam</option><option>Library</option><option>Lab Fee</option>
            </select>
          )}

          {activeTab === 'payments' && (
            <select value={selectedPaymentMethod} onChange={(e) => setSelectedPaymentMethod(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 font-medium outline-none cursor-pointer">
              <option>All Methods</option><option>Online</option><option>Cash</option>
            </select>
          )}

          {activeTab === 'dues' && (
            <select value={selectedDuesStatus} onChange={(e) => setSelectedDuesStatus(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 font-medium outline-none cursor-pointer">
              <option>All Status</option><option>Pending</option><option>Overdue</option>
            </select>
          )}
          
          <button onClick={handleExportCSV} className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-600 font-medium px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer shadow-sm">
            <Download size={16} /> Export Excel
          </button>
        </div>
      </div>

      {/* =========================================================
          MODULE 1: FEE STRUCTURE GRID 
          ========================================================= */}
      {activeTab === 'structure' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((fee, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col justify-between group relative">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800 text-lg group-hover:text-brand transition-colors">{fee.name}</h3>
                  <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200">
                    {fee.period}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mt-1 font-medium">{fee.grade}</p>
              </div>
              <div className="mt-6 border-t border-gray-50 pt-4 flex justify-between items-center">
                <div>
                  <span className="text-xs text-gray-400 font-semibold block">Standard Charge</span>
                  <span className="text-2xl font-black text-brand">{fee.amount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleEditClick(fee, idx)} className="p-1.5 rounded-md hover:bg-gray-50 text-indigo-600 transition-colors cursor-pointer"><Pencil size={15} /></button>
                  <button onClick={() => handleDeleteItem(idx)} className="p-1.5 rounded-md hover:bg-gray-50 text-red-600 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================
          MODULE 2: STUDENT PAYMENTS RECORD SHEET
          ========================================================= */}
      {activeTab === 'payments' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Grade & Section</th>
                <th className="px-6 py-4">Fee Type</th>
                <th className="px-6 py-4">Receipt No.</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Paid Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredPayments.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{row.student}</div>
                    <div className="text-xs font-mono text-gray-400 mt-0.5">{row.id}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{row.grade}</td>
                  <td className="px-6 py-4 font-medium">{row.type}</td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{row.receipt}</td>
                  <td className="px-6 py-4 font-bold text-gray-900">{row.amount}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{row.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${
                      row.status === 'Paid' ? 'bg-green-50 border-green-200 text-green-700' :
                      row.status === 'Overdue' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-gray-500">{row.method}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2.5">
                      <button onClick={() => handleEditClick(row, idx)} className="text-indigo-600 hover:text-indigo-900 cursor-pointer"><Pencil size={15} /></button>
                      <button onClick={() => handleDeleteItem(idx)} className="text-red-600 hover:text-red-900 cursor-pointer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* =========================================================
          MODULE 3: PENDING DUES ACCOUNT LIST
          ========================================================= */}
      {activeTab === 'dues' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Grade & Section</th>
                <th className="px-6 py-4">Fee Type</th>
                <th className="px-6 py-4">Due Amount</th>
                <th className="px-6 py-4">Days Overdue</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Reminders / Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredDues.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{row.student}</div>
                    <div className="text-xs font-mono text-gray-400 mt-0.5">{row.id}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{row.grade}</td>
                  <td className="px-6 py-4 font-medium">{row.type}</td>
                  <td className="px-6 py-4 font-bold text-gray-950">{row.amount}</td>
                  <td className="px-6 py-4 font-semibold text-xs text-red-600">{row.overdueDays}</td>
                  <td className="px-6 py-4 text-xs text-gray-500 flex items-center gap-1.5 pt-6">
                    <Calendar size={12} className="text-gray-400" /> {row.date}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${
                      row.status === 'Overdue' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-4">
                      <button onClick={() => alert(`Fee reminder notice pushed to ${row.student}'s linked parent details profile!`)} className="px-3 py-1 bg-brand-light text-brand hover:bg-brand hover:text-white border border-brand/20 text-xs font-bold rounded-md transition-colors shadow-inner cursor-pointer">
                        Send Reminder
                      </button>
                      <button onClick={() => handleEditClick(row, idx)} className="text-indigo-600 hover:text-indigo-900 cursor-pointer"><Pencil size={15} /></button>
                      <button onClick={() => handleDeleteItem(idx)} className="text-red-600 hover:text-red-900 cursor-pointer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* =========================================================
          INTERACTIVE DYNAMIC EDIT FINANCES CONFIGURATION OVERLAY MODAL
          ========================================================= */}
      {isEditModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">
                Edit {activeTab === 'structure' ? 'Fee Category' : activeTab === 'payments' ? 'Payment Record' : 'Outstanding Account'}
              </h2>
              <button onClick={() => { setIsEditModalOpen(false); setEditingItem(null); }} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><X size={18} /></button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {/* EDIT OPTIONS DIMENSION A: FEE STRUCTURE CATEGORY SHEET */}
              {activeTab === 'structure' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fee Category Name</label>
                    <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-semibold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Level Scope</label>
                    <input required type="text" value={editingItem.grade} onChange={e => setEditingItem({...editingItem, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Standard Cost Amount</label>
                      <input required type="text" value={editingItem.amount} onChange={e => setEditingItem({...editingItem, amount: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-mono" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Billing Period</label>
                      <select value={editingItem.period} onChange={e => setEditingItem({...editingItem, period: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Annual</option><option>Quarterly</option><option>Monthly</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* EDIT OPTIONS DIMENSION B: PAYMENTS LEDGER VIEWS */}
              {activeTab === 'payments' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Student Name</label>
                      <input required type="text" value={editingItem.student} onChange={e => setEditingItem({...editingItem, student: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Class/Grade</label>
                      <input type="text" value={editingItem.grade} onChange={e => setEditingItem({...editingItem, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Receipt Number</label>
                      <input type="text" value={editingItem.receipt} onChange={e => setEditingItem({...editingItem, receipt: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-mono" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Amount Transacted</label>
                      <input required type="text" value={editingItem.amount} onChange={e => setEditingItem({...editingItem, amount: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-mono" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Paid Timeline Status</label>
                      <select value={editingItem.status} onChange={e => setEditingItem({...editingItem, status: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Paid</option><option>Pending</option><option>Overdue</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Method Channel</label>
                      <select value={editingItem.method} onChange={e => setEditingItem({...editingItem, method: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Online</option><option>Cash</option><option>-</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* EDIT OPTIONS DIMENSION C: OUTSTANDING DUES PANELS */}
              {activeTab === 'dues' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Student Name</label>
                      <input required type="text" value={editingItem.student} onChange={e => setEditingItem({...editingItem, student: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Class/Grade</label>
                      <input type="text" value={editingItem.grade} onChange={e => setEditingItem({...editingItem, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Due Balance Amount</label>
                      <input required type="text" value={editingItem.amount} onChange={e => setEditingItem({...editingItem, amount: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors font-mono" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Days Overdue Tag</label>
                      <input type="text" value={editingItem.overdueDays} onChange={e => setEditingItem({...editingItem, overdueDays: e.target.value})} placeholder="Eg 30D or -" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors font-mono" />
                    </div>
                  </div>
                  <div>
                    <label className="Account Status Allocation Profile block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Account Status</label>
                    <select value={editingItem.status} onChange={e => setEditingItem({...editingItem, status: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                      <option>Pending</option><option>Overdue</option>
                    </select>
                  </div>
                </>
              )}

              {/* Actions Control Footer Layer Links */}
              <div className="pt-4 border-t border-gray-100 flex justify-end gap-2 text-sm font-semibold">
                <button type="button" onClick={() => { setIsEditModalOpen(false); setEditingItem(null); }} className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand hover:bg-brand/90 text-white rounded-lg transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"><Save size={14} /> Update Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}