import { useState, useEffect } from 'react';
import { Search, FileSpreadsheet, Plus, X, Save, Pencil, Trash2 } from 'lucide-react';
import { mockStudents, mockStaff, mockParents } from '../data/mockUserData';

export default function UserManagement({ globalTriggerAdd, resetGlobalTrigger }) {
  const [activeTab, setActiveTab] = useState('students'); // Toggle keys: students | staff | parents
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Reactive Data State Repositories
  const [studentsList, setStudentsList] = useState(mockStudents);
  const [staffList, setStaffList] = useState(mockStaff);
  const [parentsList, setParentsList] = useState(mockParents);

  // 2. Dropdown Allocation Filtering States
  const [selectedGrade, setSelectedGrade] = useState('All Grade');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedDept, setSelectedDept] = useState('All Departments');

  // 3. New Entry Modals Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', email: '', grade: 'Grade 5-A', guardian: '' });
  const [newStaff, setNewStaff] = useState({ name: '', email: '', role: 'Teacher', subjects: '' });
  const [newParent, setNewParent] = useState({ name: '', email: '', phone: '', children: '' });

  // 4. Edit Functionality Management States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // 5. Global Topbar Trigger Effect with Reset Cleanup Lifecycle Hook
  useEffect(() => {
    if (globalTriggerAdd > 0) {
      setActiveTab('students'); 
      setIsModalOpen(true);     
      if (resetGlobalTrigger) resetGlobalTrigger(); 
    }
  }, [globalTriggerAdd, resetGlobalTrigger]);

  // Count metrics dynamically reading from individual state lengths
  const counts = {
    students: studentsList.length,
    staff: staffList.length,
    parents: parentsList.length
  };

  // 6. Active View Live Data Compilers Matching Dynamic Selection Criteria
  const filteredStudents = studentsList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = selectedGrade === 'All Grade' || s.grade.startsWith(selectedGrade);
    const matchesStatus = selectedStatus === 'All Status' || s.status === selectedStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const filteredStaff = staffList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'All Departments' || s.role.toLowerCase().includes(selectedDept.toLowerCase()) || s.subjects.toLowerCase().includes(selectedDept.toLowerCase());
    return matchesSearch && matchesDept;
  });

  const filteredParents = parentsList.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = selectedGrade === 'All Grade' || p.children.includes(selectedGrade);
    const matchesStatus = selectedStatus === 'All Status' || p.status === selectedStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  // 7. Core Row Deletion Handlers
  const handleDeleteRow = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    if (activeTab === 'students') {
      setStudentsList(prev => prev.filter(item => item.id !== id));
    } else if (activeTab === 'staff') {
      setStaffList(prev => prev.filter(item => item.id !== id));
    } else {
      setParentsList(prev => prev.filter(item => item.id !== id));
    }
  };

  // 8. Open Edit Modal Target Core Triggers
  const handleEditClick = (item) => {
    setEditingItem({ ...item }); // Deep copy to prevent mutating list state before saving
    setIsEditModalOpen(true);
  };

  // 9. Process and Save Record Modifications Handlers
  const handleEditSubmit = (e) => {
    e.preventDefault();

    if (activeTab === 'students') {
      setStudentsList(prev => prev.map(item => item.id === editingItem.id ? editingItem : item));
    } else if (activeTab === 'staff') {
      setStaffList(prev => prev.map(item => item.id === editingItem.id ? editingItem : item));
    } else {
      setParentsList(prev => prev.map(item => item.id === editingItem.id ? editingItem : item));
    }

    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  // 10. Complete Functional Excel / CSV Export Engine
  const handleExportCSV = () => {
    let csvRows = [];
    if (activeTab === 'students') {
      csvRows.push(["Student ID", "Name", "Email", "Grade/Class", "Guardian", "Status", "Joined Date"]);
      filteredStudents.forEach(s => csvRows.push([s.id, s.name, s.email, s.grade, s.guardian, s.status, s.joined]));
    } else if (activeTab === 'staff') {
      csvRows.push(["Employee ID", "Name", "Email", "Role/Department", "Subjects", "Status", "Joined Date"]);
      filteredStaff.forEach(s => csvRows.push([s.id, s.name, s.email, s.role, s.subjects, s.status, s.joined]));
    } else {
      csvRows.push(["Parent ID", "Name", "Email", "Phone", "Linked Children", "Status", "Joined Date"]);
      filteredParents.forEach(p => csvRows.push([p.id, p.name, p.email, p.phone, p.children, p.status, p.joined]));
    }

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvRows.map(rowArray => rowArray.map(val => `"${String(val).replace(/"/g, '""')}"`).join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab}_view_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 11. Context Append New Data Submit Handlers
  const handleAddStudentSubmit = (e) => {
    e.preventDefault();
    const nextIdNumber = 24000 + studentsList.length + 1;
    const generatedRecord = {
      id: `STU-${nextIdNumber}`,
      name: newStudent.name,
      email: newStudent.email,
      grade: newStudent.grade,
      guardian: `${newStudent.guardian} (Father)`,
      status: "Active",
      joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };
    setStudentsList([generatedRecord, ...studentsList]);
    setIsModalOpen(false);
    setNewStudent({ name: '', email: '', grade: 'Grade 5-A', guardian: '' });
  };

  const handleAddStaffSubmit = (e) => {
    e.preventDefault();
    const nextIdNumber = 1000 + staffList.length + 1;
    const generatedRecord = {
      id: `EMP-${nextIdNumber}`,
      name: newStaff.name,
      email: newStaff.email,
      role: newStaff.role,
      subjects: newStaff.subjects || "General Operations",
      status: "Active",
      joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };
    setStaffList([generatedRecord, ...staffList]);
    setIsModalOpen(false);
    setNewStaff({ name: '', email: '', role: 'Teacher', subjects: '' });
  };

  const handleAddParentSubmit = (e) => {
    e.preventDefault();
    const nextIdNumber = 3000 + parentsList.length + 1;
    const generatedRecord = {
      id: `PAR-${nextIdNumber}`,
      name: newParent.name,
      email: newParent.email,
      phone: newParent.phone,
      children: newParent.children ? `${newParent.children} (Gr 5)` : "Not Linked Yet",
      status: "Active",
      joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };
    setParentsList([generatedRecord, ...parentsList]);
    setIsModalOpen(false);
    setNewParent({ name: '', email: '', phone: '', children: '' });
  };

  const getStatusBadge = (status) => {
    const config = {
      Active: 'bg-green-50 text-green-700 border-green-200',
      Inactive: 'bg-red-50 text-red-700 border-red-200',
      'On Leave': 'bg-amber-50 text-amber-700 border-amber-200'
    };
    return (
      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${config[status] || 'bg-gray-50'}`}>
        • {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 text-left">
      {/* View Header Frame */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
        <p className="text-sm text-gray-500 mt-1">Manage Students, Staffs and parents across the school</p>
      </div>

      {/* Segment Mode Selection Tabs */}
      <div className="flex border-b border-gray-200">
        {['students', 'staff', 'parents'].map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setSearchQuery(''); setSelectedGrade('All Grade'); setSelectedStatus('All Status'); }}
            className={`px-6 py-3 text-sm font-semibold capitalize border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === tab ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
            <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === tab ? 'bg-brand/10 text-brand' : 'bg-gray-100 text-gray-600'}`}>
              {counts[tab] < 10 ? `0${counts[tab]}` : counts[tab]}
            </span>
          </button>
        ))}
      </div>

      {/* Filter and Tool Interaction Control Ribbon Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-full md:w-80">
          <Search className="text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or ID..."
            className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-gray-400 text-gray-700"
          />
        </div>

        {/* Filters Matrix */}
        <div className="flex flex-wrap items-center gap-3">
          {activeTab === 'students' && (
            <>
              <select value={selectedGrade} onChange={(e) => setSelectedGrade(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 outline-none cursor-pointer">
                <option>All Grade</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option>
              </select>
              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 outline-none cursor-pointer">
                <option>All Status</option><option>Active</option><option>Inactive</option>
              </select>
            </>
          )}
          {activeTab === 'staff' && (
            <select value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 outline-none cursor-pointer">
              <option>All Departments</option><option>Teacher</option><option>Senior Teacher</option><option>Coach</option><option>Staff</option>
            </select>
          )}
          {activeTab === 'parents' && (
            <>
              <select value={selectedGrade} onChange={(e) => setSelectedGrade(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 outline-none cursor-pointer">
                <option>All Grade</option><option>Gr 4</option><option>Gr 5</option><option>Gr 6</option><option>Gr 7</option>
              </select>
              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 outline-none cursor-pointer">
                <option>All Status</option><option>Active</option><option>Inactive</option>
              </select>
            </>
          )}

          <button onClick={handleExportCSV} className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-600 font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm cursor-pointer">
            <FileSpreadsheet size={16} /> Export View
          </button>
          
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm cursor-pointer"
          >
            <Plus size={16} /> Add {activeTab === 'students' ? 'Student' : activeTab === 'staff' ? 'Teacher' : 'Parent'}
          </button>
        </div>
      </div>

      {/* Unified Table Content Framework */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="bg-gray-50/70 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
              {activeTab === 'students' && (
                <>
                  <th className="px-6 py-4">Student Details</th>
                  <th className="px-6 py-4">Student ID</th>
                  <th className="px-6 py-4">Grade/Class</th>
                  <th className="px-6 py-4">Guardian</th>
                </>
              )}
              {activeTab === 'staff' && (
                <>
                  <th className="px-6 py-4">Staff Details</th>
                  <th className="px-6 py-4">Employee ID</th>
                  <th className="px-6 py-4">Departments/Role</th>
                  <th className="px-6 py-4">Subjects</th>
                </>
              )}
              {activeTab === 'parents' && (
                <>
                  <th className="px-6 py-4">Parent Details</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Linked Student(s)</th>
                </>
              )}
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Joined Date</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {/* STUDENTS ROWS */}
            {activeTab === 'students' && filteredStudents.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">{row.name}</div>
                  <div className="text-xs text-gray-400">{row.email}</div>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-gray-600">{row.id}</td>
                <td className="px-6 py-4">{row.grade}</td>
                <td className="px-6 py-4 text-gray-600">{row.guardian}</td>
                <td className="px-6 py-4">{getStatusBadge(row.status)}</td>
                <td className="px-6 py-4 text-gray-500 text-xs">{row.joined}</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <button onClick={() => handleEditClick(row)} className="text-indigo-600 hover:text-indigo-900 transition-colors cursor-pointer"><Pencil size={15} /></button>
                    <button onClick={() => handleDeleteRow(row.id)} className="text-red-600 hover:text-red-900 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}

            {/* STAFF ROWS */}
            {activeTab === 'staff' && filteredStaff.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">{row.name}</div>
                  <div className="text-xs text-gray-400">{row.email}</div>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-gray-600">{row.id}</td>
                <td className="px-6 py-4">{row.role}</td>
                <td className="px-6 py-4 text-xs text-gray-600 max-w-xs truncate">{row.subjects}</td>
                <td className="px-6 py-4">{getStatusBadge(row.status)}</td>
                <td className="px-6 py-4 text-gray-500 text-xs">{row.joined}</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <button onClick={() => handleEditClick(row)} className="text-indigo-600 hover:text-indigo-900 transition-colors cursor-pointer"><Pencil size={15} /></button>
                    <button onClick={() => handleDeleteRow(row.id)} className="text-red-600 hover:text-red-900 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}

            {/* PARENTS ROWS */}
            {activeTab === 'parents' && filteredParents.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">{row.name}</div>
                  <div className="text-xs text-gray-400">{row.email}</div>
                </td>
                <td className="px-6 py-4 text-xs text-gray-600">{row.phone}</td>
                <td className="px-6 py-4 text-brand font-semibold">{row.children}</td>
                <td className="px-6 py-4">{getStatusBadge(row.status)}</td>
                <td className="px-6 py-4 text-gray-500 text-xs">{row.joined}</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <button onClick={() => handleEditClick(row)} className="text-indigo-600 hover:text-indigo-900 transition-colors cursor-pointer"><Pencil size={15} /></button>
                    <button onClick={() => handleDeleteRow(row.id)} className="text-red-600 hover:text-red-900 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* =========================================================
          INTERACTIVE ADD RECORD MODAL FORMS LAYER
          ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">
                Add New {activeTab === 'students' ? 'Student Profile' : activeTab === 'staff' ? 'Staff Employee' : 'Parent Contact'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><X size={18} /></button>
            </div>
            
            <form onSubmit={activeTab === 'students' ? handleAddStudentSubmit : activeTab === 'staff' ? handleAddStaffSubmit : handleAddParentSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                <input required type="text" value={activeTab === 'students' ? newStudent.name : activeTab === 'staff' ? newStaff.name : newParent.name} onChange={e => activeTab === 'students' ? setNewStudent({...newStudent, name: e.target.value}) : activeTab === 'staff' ? setNewStaff({...newStaff, name: e.target.value}) : setNewParent({...newParent, name: e.target.value})} placeholder="Eg Jane Doe" className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                <input required type="email" value={activeTab === 'students' ? newStudent.email : activeTab === 'staff' ? newStaff.email : newParent.email} onChange={e => activeTab === 'students' ? setNewStudent({...newStudent, email: e.target.value}) : activeTab === 'staff' ? setNewStaff({...newStaff, email: e.target.value}) : setNewParent({...newParent, email: e.target.value})} placeholder="username@example.com" className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
              </div>

              {activeTab === 'students' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade level Allocation</label>
                    <select value={newStudent.grade} onChange={e => setNewStudent({...newStudent, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none p-2 rounded-lg text-sm transition-colors cursor-pointer text-gray-700">
                      <option>Grade 4-A</option><option>Grade 5-A</option><option>Grade 5-B</option><option>Grade 6-A</option><option>Grade 7-A</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Primary Guardian Name</label>
                    <input required type="text" value={newStudent.guardian} onChange={e => setNewStudent({...newStudent, guardian: e.target.value})} placeholder="Guardian full name" className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                </>
              )}

              {activeTab === 'staff' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Institutional Title Role</label>
                    <select value={newStaff.role} onChange={e => setNewStaff({...newStaff, role: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none p-2 rounded-lg text-sm transition-colors cursor-pointer text-gray-700">
                      <option>Teacher</option><option>Senior Teacher</option><option>Head of Department</option><option>Coach</option><option>School Counselor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Assigned Academic Subjects</label>
                    <input type="text" value={newStaff.subjects} onChange={e => setNewStaff({...newStaff, subjects: e.target.value})} placeholder="Eg Algebra, Chemistry (Comma separated)" className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                </>
              )}

              {activeTab === 'parents' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Contact Phone Number</label>
                    <input required type="text" value={newParent.phone} onChange={e => setNewParent({...newParent, phone: e.target.value})} placeholder="+1 (555) 000-0000" className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Linked Student Name</label>
                    <input required type="text" value={newParent.children} onChange={e => setNewParent({...newParent, children: e.target.value})} placeholder="Student full name" className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-2 text-sm font-semibold">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand hover:bg-brand/90 text-white rounded-lg transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"><Save size={14} /> Save Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          INTERACTIVE DYNAMIC EDIT PROFILE OVERLAY MODAL FORM
          ========================================================= */}
      {isEditModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">Edit {activeTab === 'students' ? 'Student' : activeTab === 'staff' ? 'Staff' : 'Parent'} (ID: {editingItem.id})</h2>
              <button onClick={() => { setIsEditModalOpen(false); setEditingItem(null); }} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><X size={18} /></button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                <input required type="email" value={editingItem.email} onChange={e => setEditingItem({...editingItem, email: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
              </div>

              {/* STUDENTS TARGET EDIT FIELDS */}
              {activeTab === 'students' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Level Class Allocation</label>
                    <select value={editingItem.grade} onChange={e => setEditingItem({...editingItem, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none p-2 rounded-lg text-sm transition-colors cursor-pointer text-gray-700">
                      <option>Grade 4-A</option><option>Grade 5-A</option><option>Grade 5-B</option><option>Grade 6-A</option><option>Grade 7-A</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Primary Guardian</label>
                    <input required type="text" value={editingItem.guardian} onChange={e => setEditingItem({...editingItem, guardian: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                </>
              )}

              {/* STAFF/TEACHER TARGET EDIT FIELDS */}
              {activeTab === 'staff' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Institutional Title Role</label>
                    <select value={editingItem.role} onChange={e => setEditingItem({...editingItem, role: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none p-2 rounded-lg text-sm transition-colors cursor-pointer text-gray-700">
                      <option>Teacher</option><option>Senior Teacher</option><option>Head of Department</option><option>Coach</option><option>School Counselor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Assigned Subjects</label>
                    <input type="text" value={editingItem.subjects} onChange={e => setEditingItem({...editingItem, subjects: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                </>
              )}

              {/* PARENTS TARGET EDIT FIELDS */}
              {activeTab === 'parents' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Contact Phone Number</label>
                    <input required type="text" value={editingItem.phone} onChange={e => setEditingItem({...editingItem, phone: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Linked Children Profile</label>
                    <input required type="text" value={editingItem.children} onChange={e => setEditingItem({...editingItem, children: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-2 rounded-lg text-sm transition-colors" />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Profile System Status</label>
                <select value={editingItem.status} onChange={e => setEditingItem({...editingItem, status: e.target.value})} className="w-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none p-2 rounded-lg text-sm transition-colors cursor-pointer text-gray-700">
                  <option>Active</option><option>Inactive</option><option>On Leave</option>
                </select>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-2 text-sm font-semibold">
                <button type="button" onClick={() => { setIsEditModalOpen(false); setEditingItem(null); }} className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand hover:bg-brand/90 text-white rounded-lg transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"><Save size={14} /> Update Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}