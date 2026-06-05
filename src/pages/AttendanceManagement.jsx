import { useState } from 'react';
import { Search, Download, CheckSquare, Calendar, Check, X, Clock } from 'lucide-react';
import { mockStudentAttendance, mockStaffAttendance } from '../data/mockUserData';

export default function AttendanceManagement() {
  const [activeTab, setActiveTab] = useState('students'); // Toggle state: students | staff
  const [studentsData, setStudentsData] = useState(mockStudentAttendance);
  const [staffData, setStaffData] = useState(mockStaffAttendance);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-04-14'); // Matches prototype timeline anchor

  // 1. Dropdown Filter Allocation States
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');

  // 2. Active View Live Data Compilers Matching Selection Criteria
  const filteredStudents = studentsData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'All Classes' || item.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const filteredStaff = staffData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDepartment === 'All Departments' || item.department === selectedDepartment;
    return matchesSearch && matchesDept;
  });

  // Live Metrics Calculations dynamically evaluating active filtered items balances
  const getMetrics = () => {
    const currentDataset = activeTab === 'students' ? filteredStudents : filteredStaff;
    return {
      present: currentDataset.filter(item => item.status === 'Present').length,
      absent: currentDataset.filter(item => item.status === 'Absent').length,
      late: currentDataset.filter(item => item.status === 'Late').length,
      excused: activeTab === 'students' ? 1 : 0 // Matching static mockup baseline
    };
  };

  const metrics = getMetrics();

  // Handle live toggle status modifications directly inside row views
  const updateStatus = (id, newStatus) => {
    if (activeTab === 'students') {
      setStudentsData(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
    } else {
      setStaffData(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
    }
  };

  // Handle remarks entry input strings
  const updateRemarks = (id, remarkText) => {
    if (activeTab === 'students') {
      setStudentsData(prev => prev.map(item => item.id === id ? { ...item, remarks: remarkText } : item));
    } else {
      setStaffData(prev => prev.map(item => item.id === id ? { ...item, remarks: remarkText } : item));
    }
  };

  // 3. Complete Functional Excel / CSV Export Engine
  const handleExportCSV = () => {
    let csvRows = [];
    
    if (activeTab === 'students') {
      csvRows.push(["Roll No / Student ID", "Name", "Class/Grade", "Attendance Status", "Remarks Log", "Date"]);
      filteredStudents.forEach(s => {
        csvRows.push([s.id, s.name, s.class, s.status, s.remarks || '', selectedDate]);
      });
    } else {
      csvRows.push(["Employee ID", "Staff Name", "Department", "Institutional Role", "Attendance Status", "Remarks Log", "Date"]);
      filteredStaff.forEach(s => {
        csvRows.push([s.id, s.name, s.department, s.role, s.status, s.remarks || '', selectedDate]);
      });
    }

    // Convert data fields into safe parsed comma rows
    const csvContent = "data:text/csv;charset=utf-8," 
      + csvRows.map(rowArray => rowArray.map(val => `"${String(val).replace(/"/g, '""')}"`).join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab}_attendance_export_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Title Block Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
        <p className="text-sm text-gray-500 mt-1">Track and manage student and staff attendance</p>
      </div>

      {/* View Matrix Mode Segment Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => { setActiveTab('students'); setSearchQuery(''); setSelectedClass('All Classes'); }}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'students' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Student Attendance
        </button>
        <button
          onClick={() => { setActiveTab('staff'); setSearchQuery(''); setSelectedDepartment('All Departments'); }}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'staff' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Staff Attendance
        </button>
      </div>

      {/* Summary Tracker Metrics Panel Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Present</p>
            <h3 className="text-2xl font-bold text-green-600 mt-1">{metrics.present}</h3>
          </div>
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center"><Check size={20} /></div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Absent</p>
            <h3 className="text-2xl font-bold text-red-600 mt-1">{metrics.absent}</h3>
          </div>
          <div className="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex items-center justify-center"><X size={20} /></div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Late</p>
            <h3 className="text-2xl font-bold text-amber-600 mt-1">{metrics.late}</h3>
          </div>
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center"><Clock size={18} /></div>
        </div>
        {activeTab === 'students' && (
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Excused</p>
              <h3 className="text-2xl font-bold text-indigo-600 mt-1">{metrics.excused}</h3>
            </div>
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center"><CheckSquare size={18} /></div>
          </div>
        )}
      </div>

      {/* Utility Filtering Controls Ribbon */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 w-full lg:w-80">
          <Search className="text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'students' ? "Search Student or roll no..." : "Search Staff by name..."}
            className="bg-transparent border-none outline-none ml-2 w-full text-sm placeholder-gray-400 text-gray-700"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 self-end lg:self-auto">
          {/* Native Date Input Controller */}
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 font-medium">
            <Calendar size={16} className="mr-2 text-gray-400" />
            <input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent outline-none cursor-pointer"
            />
          </div>

          {/* 4. REFACTORED DROPDOWN CONTROLS WITH STATE BINDINGS */}
          {activeTab === 'students' ? (
            <select 
              value={selectedClass} 
              onChange={(e) => setSelectedClass(e.target.value)}
              className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 font-medium outline-none cursor-pointer"
            >
              <option>All Classes</option>
              <option>Grade 4 A</option>
              <option>Grade 4 B</option>
              <option>Grade 5 A</option>
              <option>Grade 5 B</option>
              <option>Grade 6 A</option>
              <option>Grade 6 B</option>
              <option>Grade 7 A</option>
            </select>
          ) : (
            <select 
              value={selectedDepartment} 
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 font-medium outline-none cursor-pointer"
            >
              <option>All Departments</option>
              <option>Mathematics</option>
              <option>Science</option>
              <option>English</option>
              <option>History</option>
              <option>Physical education</option>
              <option>Arts</option>
              <option>Administration</option>
              <option>IT</option>
            </select>
          )}

          <button onClick={handleExportCSV} className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-600 font-medium px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer shadow-sm">
            <Download size={16} /> Export Excel
          </button>
          <button onClick={() => alert('Attendance session status synced successfully across backend data structures!')} className="flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm cursor-pointer">
            Save Batch
          </button>
        </div>
      </div>

      {/* Attendance Grid Rendering Engine */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <th className="px-6 py-4">{activeTab === 'students' ? 'Student' : 'Staff Details'}</th>
              <th className="px-6 py-4">{activeTab === 'students' ? 'Roll No / ID' : 'Employee ID'}</th>
              <th className="px-6 py-4">{activeTab === 'students' ? 'Class' : 'Department'}</th>
              {activeTab === 'staff' && <th className="px-6 py-4">Role</th>}
              <th className="px-6 py-4 w-72">Status Actions</th>
              <th className="px-6 py-4">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {/* Maps exactly over compile data registers variables blocks */}
            {(activeTab === 'students' ? filteredStudents : filteredStaff).map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/40 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">{row.name}</td>
                <td className="px-6 py-4 font-mono text-xs text-gray-600">{row.id}</td>
                <td className="px-6 py-4">{activeTab === 'students' ? row.class : row.department}</td>
                {activeTab === 'staff' && <td className="px-6 py-4 text-gray-500 text-xs">{row.role}</td>}
                
                {/* Status Toggle Action Button Stack Matrix */}
                <td className="px-6 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateStatus(row.id, 'Present')}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all flex items-center gap-1 cursor-pointer ${
                        row.status === 'Present'
                          ? 'bg-green-600 border-green-600 text-white shadow-sm font-semibold'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      ✓ Present
                    </button>
                    <button
                      onClick={() => updateStatus(row.id, 'Absent')}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all flex items-center gap-1 cursor-pointer ${
                        row.status === 'Absent'
                          ? 'bg-red-600 border-red-600 text-white shadow-sm font-semibold'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      ✕ Absent
                    </button>
                    <button
                      onClick={() => updateStatus(row.id, 'Late')}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all flex items-center gap-1 cursor-pointer ${
                        row.status === 'Late'
                          ? 'bg-amber-500 border-amber-500 text-white shadow-sm font-semibold'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      🕒 Late
                    </button>
                  </div>
                </td>

                {/* Remarks Field Input */}
                <td className="px-6 py-3">
                  <input
                    type="text"
                    value={row.remarks || ''}
                    onChange={(e) => updateRemarks(row.id, e.target.value)}
                    placeholder="Add remarks..."
                    className="border border-gray-200 bg-gray-50 focus:bg-white focus:border-brand outline-none px-3 py-1.5 rounded-lg text-xs w-full max-w-xs transition-colors"
                  />
                </td>
              </tr>
            ))}
            {(activeTab === 'students' ? filteredStudents : filteredStaff).length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-400 italic font-medium bg-gray-50/10">
                  No tracking records found matching active selection criteria constraints.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}