import { useState } from 'react';
import { Search, Plus, Calendar, Clock, BookOpen, AlertTriangle, X, Save, Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { mockClasses, mockSubjects, mockTimetable, mockExams } from '../data/mockUserData';

export default function AcademicManagement() {
  const [activeTab, setActiveTab] = useState('classes'); // Switch positions: classes | subjects | timetable | exams
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Reactive Data State Repositories
  const [classesList, setClassesList] = useState(mockClasses);
  const [subjectsList, setSubjectsList] = useState(mockSubjects);
  const [timetableList, setTimetableList] = useState(mockTimetable);
  const [examsList, setExamsList] = useState(mockExams);

  // 2. Filter Values Management States
  const [selectedGrade, setSelectedGrade] = useState('All Grade');
  const [timetableGrade, setTimetableGrade] = useState('Grade 3');

  // 3. Accordion Management States
  const [expandedExamId, setExpandedExamId] = useState(null);

  // 4. Conditional Entry Modals Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClass, setNewClass] = useState({ grade: 'Grade 5', section: '', room: '', teacher: '', schedule: 'Mon - Fri 8:00-15:00', studentsCount: 0 });
  const [newSubject, setNewSubject] = useState({ name: '', code: '', teacher: '', hoursPerWeek: '5h', grade: 'Grade 5' });
  const [newPeriod, setNewPeriod] = useState({ time: '', day: 'monday', subject: '', teacher: '', room: '' });
  const [newExam, setNewExam] = useState({ title: '', type: 'Upcoming', subject: 'Mathematics', grade: 'Grade 5', date: '', metric: 'Pending' });

  // 5. Edit Functionality Management States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const tabs = [
    { id: 'classes', name: 'Classes & Sections' },
    { id: 'subjects', name: 'Subjects' },
    { id: 'timetable', name: 'Timetable' },
    { id: 'exams', name: 'Exams & Results' }
  ];

  // 6. Multi-Layer Filter Evaluation Arrays
  const filteredClasses = classesList.filter(c => {
    const matchesSearch = c.grade.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.section.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.teacher.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const filteredSubjects = subjectsList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.teacher.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = selectedGrade === 'All Grade' || s.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const filteredExams = examsList.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.details.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // =========================================================
  // CORE DELETION HANDLERS
  // =========================================================
  const handleDeleteItem = (id, extraKey = null) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    if (activeTab === 'classes') {
      setClassesList(prev => prev.filter(c => c.id !== id));
    } else if (activeTab === 'subjects') {
      setSubjectsList(prev => prev.filter(s => s.code !== id));
    } else if (activeTab === 'exams') {
      setExamsList(prev => prev.filter(e => e.id !== id));
      if (expandedExamId === id) setExpandedExamId(null);
    } else if (activeTab === 'timetable') {
      setTimetableList(prev => prev.map((slot, idx) => {
        if (idx === id) {
          const updatedSlot = { ...slot };
          delete updatedSlot[extraKey];
          return updatedSlot;
        }
        return slot;
      }));
    }
  };

  // =========================================================
  // CORE EDIT TRIGGER INITIALIZERS
  // =========================================================
  const handleEditClick = (item, extraData = null) => {
    if (activeTab === 'timetable') {
      setEditingItem({
        slotIndex: extraData.index,
        day: extraData.day,
        time: item.time,
        subject: item[extraData.day].subject,
        teacher: item[extraData.day].teacher,
        room: item[extraData.day].room
      });
    } else if (activeTab === 'exams') {
      const parts = item.details.split(' • ');
      setEditingItem({
        ...item,
        date: parts[0] || '',
        grade: parts[1] || 'Grade 5',
        subject: parts[2] || 'Mathematics'
      });
    } else {
      setEditingItem({ ...item });
    }
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();

    if (activeTab === 'classes') {
      setClassesList(prev => prev.map(c => c.id === editingItem.id ? editingItem : c));
    } else if (activeTab === 'subjects') {
      setSubjectsList(prev => prev.map(s => s.code === editingItem.code ? editingItem : s));
    } else if (activeTab === 'exams') {
      const formattedDetails = `${editingItem.date} • ${editingItem.grade} • ${editingItem.subject}`;
      const updatedRecord = {
        id: editingItem.id,
        title: editingItem.title,
        type: editingItem.type,
        details: formattedDetails,
        metric: editingItem.type === 'Completed' ? editingItem.metric : (editingItem.type === 'Scheduled' ? '8/8 Modules' : 'Pending')
      };
      setExamsList(prev => prev.map(ex => ex.id === editingItem.id ? updatedRecord : ex));
    } else if (activeTab === 'timetable') {
      setTimetableList(prev => prev.map((slot, idx) => {
        if (idx === editingItem.slotIndex) {
          return {
            ...slot,
            [editingItem.day]: {
              subject: editingItem.subject,
              teacher: editingItem.teacher,
              room: editingItem.room
            }
          };
        }
        return slot;
      }));
    }

    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  // =========================================================
  // CORE ADDING SUBMISSION HANDLERS
  // =========================================================
  const handleAddClassSubmit = (e) => {
    e.preventDefault();
    const nextId = `CLS-${String(classesList.length + 1).padStart(2, '0')}`;
    const record = {
      id: nextId,
      grade: newClass.grade,
      section: newClass.section.toUpperCase().startsWith('SECTION') ? newClass.section : `Section ${newClass.section.toUpperCase()}`,
      room: newClass.room.toUpperCase().startsWith('ROOM') ? newClass.room : `Room ${newClass.room}`,
      studentsCount: Number(newClass.studentsCount) || 0,
      teacher: newClass.teacher,
      schedule: newClass.schedule
    };

    setClassesList([...classesList, record]);
    setIsModalOpen(false);
    setNewClass({ grade: 'Grade 5', section: '', room: '', teacher: '', schedule: 'Mon - Fri 8:00-15:00', studentsCount: 0 });
  };

  const handleAddSubjectSubmit = (e) => {
    e.preventDefault();
    const record = {
      code: newSubject.code.toUpperCase(),
      name: newSubject.name,
      teacher: newSubject.teacher,
      hoursPerWeek: newSubject.hoursPerWeek.endsWith('h') ? newSubject.hoursPerWeek : `${newSubject.hoursPerWeek}h`,
      grade: newSubject.grade
    };

    setSubjectsList([...subjectsList, record]);
    setIsModalOpen(false);
    setNewSubject({ name: '', code: '', teacher: '', hoursPerWeek: '5h', grade: 'Grade 5' });
  };

  const handleAddPeriodSubmit = (e) => {
    e.preventDefault();
    const formattedTime = newPeriod.time;
    const existingSlotIndex = timetableList.findIndex(slot => slot.time === formattedTime && !slot.isBreak);

    if (existingSlotIndex > -1) {
      const updatedTimetable = [...timetableList];
      updatedTimetable[existingSlotIndex] = {
        ...updatedTimetable[existingSlotIndex],
        [newPeriod.day]: {
          subject: newPeriod.subject,
          teacher: newPeriod.teacher,
          room: newPeriod.room.toUpperCase().startsWith('ROOM') || newPeriod.room.toUpperCase().startsWith('LAB') ? newPeriod.room : `Room ${newPeriod.room}`
        }
      };
      setTimetableList(updatedTimetable);
    } else {
      const newSlot = {
        time: formattedTime,
        [newPeriod.day]: {
          subject: newPeriod.subject,
          teacher: newPeriod.teacher,
          room: newPeriod.room.toUpperCase().startsWith('ROOM') || newPeriod.room.toUpperCase().startsWith('LAB') ? newPeriod.room : `Room ${newPeriod.room}`
        }
      };
      setTimetableList([...timetableList, newSlot]);
    }

    setIsModalOpen(false);
    setNewPeriod({ time: '', day: 'monday', subject: '', teacher: '', room: '' });
  };

  const handleAddExamSubmit = (e) => {
    e.preventDefault();
    const nextId = `EX-${String(examsList.length + 1).padStart(2, '0')}`;
    const formattedDetails = `${newExam.date} • ${newExam.grade} • ${newExam.subject}`;

    const record = {
      id: nextId,
      title: newExam.title,
      type: newExam.type,
      details: formattedDetails,
      metric: newExam.type === 'Completed' ? newExam.metric : (newExam.type === 'Scheduled' ? '8/8 Modules' : 'Pending')
    };

    setExamsList([record, ...examsList]);
    setIsModalOpen(false);
    setNewExam({ title: '', type: 'Upcoming', subject: 'Mathematics', grade: 'Grade 5', date: '', metric: 'Pending' });
  };

  return (
    <div className="space-y-6 text-left">
      {/* Upper Context Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Academic Management</h1>
        <p className="text-sm text-gray-500 mt-1">Classes, subject, Timetable and exams</p>
      </div>

      {/* Primary Navigation Tab Controller */}
      <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearchQuery(''); setExpandedExamId(null); }}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === tab.id ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Operational Utility Ribbon Bar */}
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

        <div className="flex items-center gap-3 self-end md:self-auto">
          {activeTab === 'subjects' && (
            <select value={selectedGrade} onChange={(e) => setSelectedGrade(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 outline-none cursor-pointer">
              <option>All Grade</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option>
            </select>
          )}
          {activeTab === 'timetable' && (
            <select value={timetableGrade} onChange={(e) => setTimetableGrade(e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg p-2 text-sm text-gray-600 outline-none cursor-pointer">
              <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option>
            </select>
          )}
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-brand hover:bg-brand/90 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-sm cursor-pointer"
          >
            <Plus size={16} /> 
            {activeTab === 'classes' && 'Add Class'}
            {activeTab === 'subjects' && 'Add Subject'}
            {activeTab === 'timetable' && 'Add Period'}
            {activeTab === 'exams' && 'Add Exam'}
          </button>
        </div>
      </div>

      {/* =========================================================
          TAB MODULE 1: CLASSES & SECTIONS MATRIX
          ========================================================= */}
      {activeTab === 'classes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((cls) => (
            <div key={cls.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{cls.grade} - {cls.section}</h3>
                    <p className="text-xs font-medium text-gray-400 mt-0.5">{cls.room}</p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-brand-light text-brand">{cls.grade}</span>
                </div>
                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2"><BookOpen size={16} className="text-gray-400" /> <span className="font-medium text-gray-800">Teacher:</span> {cls.teacher}</div>
                  <div className="flex items-center gap-2"><Clock size={16} className="text-gray-400" /> <span>{cls.schedule}</span></div>
                </div>
              </div>
              <div className="border-t border-gray-100 mt-4 pt-3 flex justify-between items-center text-xs text-gray-500 font-medium">
                <span>{cls.studentsCount} Students Enrolled</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => handleEditClick(cls)} className="text-indigo-600 hover:text-indigo-900 transition-colors cursor-pointer"><Pencil size={15} /></button>
                  <button onClick={() => handleDeleteItem(cls.id)} className="text-red-600 hover:text-red-900 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================
          TAB MODULE 2: SUBJECTS LIST SHEET
          ========================================================= */}
      {activeTab === 'subjects' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">Subject Name</th>
                <th className="px-6 py-4">Code</th>
                <th className="px-6 py-4">Assigned Teacher</th>
                <th className="px-6 py-4">Hrs/Wk</th>
                <th className="px-6 py-4">Grade Allocation</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredSubjects.map((sub) => (
                <tr key={sub.code} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">{sub.name}</td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{sub.code}</td>
                  <td className="px-6 py-4">{sub.teacher}</td>
                  <td className="px-6 py-4 text-gray-600">{sub.hoursPerWeek}</td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">{sub.grade}</span></td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => handleEditClick(sub)} className="text-indigo-600 hover:text-indigo-900 transition-colors cursor-pointer"><Pencil size={15} /></button>
                      <button onClick={() => handleDeleteItem(sub.code)} className="text-red-600 hover:text-red-900 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* =========================================================
          TAB MODULE 3: TIMETABLE WEEKLY GRID
          ========================================================= */}
      {activeTab === 'timetable' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full border-collapse table-fixed min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="px-4 py-4 w-44 border-r border-gray-100">Time</th>
                <th className="px-4 py-4">Monday</th>
                <th className="px-4 py-4">Tuesday</th>
                <th className="px-4 py-4">Wednesday</th>
                <th className="px-4 py-4">Thursday</th>
                <th className="px-4 py-4">Friday</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
              {timetableList.map((slot, index) => {
                if (slot.isBreak) {
                  return (
                    <tr key={index} className="bg-amber-50/40 text-center font-bold tracking-widest text-amber-800">
                      <td className="px-4 py-3 font-medium text-gray-500 border-r border-gray-100 bg-gray-50/50">{slot.time}</td>
                      <td colSpan={5} className="px-4 py-3 border-t border-b border-amber-100/70">{slot.label}</td>
                    </tr>
                  );
                }

                const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
                return (
                  <tr key={index} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-4 py-4 font-medium text-gray-500 border-r border-gray-100 bg-gray-50/30 text-center flex flex-col justify-center items-center gap-1">
                      <Clock size={14} className="text-gray-400" /> {slot.time}
                    </td>
                    {days.map((day) => {
                      const session = slot[day];
                      return (
                        <td key={day} className="px-3 py-3 vertical-top border-r border-gray-100 last:border-0 relative group">
                          {session ? (
                            <div className={`p-2.5 rounded-lg border relative ${session.overlap ? 'bg-rose-50/60 border-rose-200 text-rose-900' : 'bg-indigo-50/40 border-indigo-100 text-indigo-950'}`}>
                              <div className="font-semibold text-sm truncate">{session.subject}</div>
                              <div className="text-gray-500 font-medium mt-0.5 truncate">{session.teacher}</div>
                              <div className="text-gray-400 font-medium mt-0.5 text-[10px]">{session.room}</div>
                              {session.overlap && (
                                <div className="flex items-center gap-1 text-[10px] text-rose-600 font-bold mt-1 bg-white px-1.5 py-0.5 rounded border border-rose-200 w-fit">
                                  <AlertTriangle size={10} /> Teacher Overlap
                                </div>
                              )}
                              
                              <div className="absolute top-1.5 right-1.5 hidden group-hover:flex items-center gap-1.5 bg-white/90 backdrop-blur-xs px-1.5 py-1 rounded border border-gray-200 shadow-xs">
                                <button onClick={() => handleEditClick(slot, { index, day })} className="text-indigo-600 hover:text-indigo-900 cursor-pointer"><Pencil size={12} /></button>
                                <button onClick={() => handleDeleteItem(index, day)} className="text-red-600 hover:text-red-900 cursor-pointer"><Trash2 size={12} /></button>
                              </div>
                            </div>
                          ) : (
                            <span className="text-gray-300 italic text-center block py-4">- Empty -</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* =========================================================
          TAB MODULE 4: EXAMS LOG TIMELINE (ACCORDION UPGRADE)
          ========================================================= */}
      {activeTab === 'exams' && (
        <div className="space-y-4">
          {filteredExams.map((exam) => {
            const isExpanded = expandedExamId === exam.id;
            return (
              <div key={exam.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200">
                
                {/* Main Exam Card Row - Toggle click container */}
                <div 
                  onClick={() => setExpandedExamId(isExpanded ? null : exam.id)}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/40 select-none"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      exam.type === 'Completed' ? 'bg-green-100 text-green-700' :
                      exam.type === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      <Calendar size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base flex items-center gap-2 flex-wrap">
                        {exam.title}
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${
                          exam.type === 'Completed' ? 'bg-green-50 border-green-200 text-green-700' :
                          exam.type === 'Scheduled' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}>
                          {exam.type}
                        </span>
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">{exam.details}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                    <div className="text-right sm:block flex items-center justify-between w-full sm:w-auto gap-4">
                      <div className="text-xs text-gray-400 font-medium">Status / Pass Metric</div>
                      <div className="font-bold text-gray-800 text-sm mt-0.5">{exam.metric}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      {/* e.stopPropagation avoids expanding accordion when secondary operational buttons are targeted */}
                      <button onClick={(e) => { e.stopPropagation(); handleEditClick(exam); }} className="text-indigo-600 hover:text-indigo-900 transition-colors cursor-pointer"><Pencil size={15} /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleDeleteItem(exam.id); }} className="text-red-600 hover:text-red-900 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                      <div className="text-gray-400 ml-1">
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Student List Details Accordion Box Section */}
                {isExpanded && (
                  <div className="bg-gray-50/50 border-t border-gray-100 p-5 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Class Performance List Ledger</h4>
                      <span className="text-[11px] font-medium bg-brand/10 text-brand px-2 py-0.5 rounded">Grade Sheet</span>
                    </div>

                    {exam.type === 'Upcoming' ? (
                      <div className="text-xs text-gray-400 italic p-3 bg-white border border-gray-100 rounded-lg text-center">
                        🔒 Performance sheets are currently hidden. Metrics will generate automatically once examination answers are verified.
                      </div>
                    ) : (
                      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-inner">
                        <table className="w-full text-left border-collapse whitespace-nowrap text-xs">
                          <thead>
                            <tr className="bg-gray-50/80 border-b border-gray-200 font-bold text-gray-500 uppercase tracking-wide text-[10px]">
                              <th className="px-4 py-2.5">Roll No</th>
                              <th className="px-4 py-2.5">Student Name</th>
                              <th className="px-4 py-2.5">Score Performance</th>
                              <th className="px-4 py-2.5">Outcome</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-gray-600 font-medium">
                            {[
                              { id: "STU-24001", name: "Liam Smith", score: "94 / 100", status: "Pass" },
                              { id: "STU-24002", name: "Noah Johnson", score: "87 / 100", status: "Pass" },
                              { id: "STU-24003", name: "Emily Brown", score: "38 / 100", status: "Fail" },
                              { id: "STU-24004", name: "Olivia Williams", score: "98 / 100", status: "Pass" },
                              { id: "STU-24005", name: "Ethan Jones", score: "74 / 100", status: "Pass" }
                            ].map((student, sIdx) => (
                              <tr key={sIdx} className="hover:bg-gray-50/40 transition-colors">
                                <td className="px-4 py-2.5 font-mono text-gray-400">{student.id}</td>
                                <td className="px-4 py-2.5 font-bold text-gray-800">{student.name}</td>
                                <td className="px-4 py-2.5 font-mono font-bold text-gray-700">{student.score}</td>
                                <td className="px-4 py-2.5">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    student.status === 'Pass' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                                  }`}>
                                    {student.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

      {/* =========================================================
          INTERACTIVE CONTEXTUAL MODAL POPUP SUBMISSION LAYER
          ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">
                {activeTab === 'classes' && 'Add New Class Section'}
                {activeTab === 'subjects' && 'Add New Subject Module'}
                {activeTab === 'timetable' && 'Schedule Period Session'}
                {activeTab === 'exams' && 'Create Exam Entry'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><X size={18} /></button>
            </div>

            <form onSubmit={activeTab === 'classes' ? handleAddClassSubmit : activeTab === 'subjects' ? handleAddSubjectSubmit : activeTab === 'timetable' ? handleAddPeriodSubmit : handleAddExamSubmit} className="p-6 space-y-4" >
              {activeTab === 'classes' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Level</label>
                      <select value={newClass.grade} onChange={e => setNewClass({...newClass, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Section Code</label>
                      <input required type="text" value={newClass.section} onChange={e => setNewClass({...newClass, section: e.target.value})} placeholder="Eg A, B or C" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Room Assignment</label>
                      <input required type="text" value={newClass.room} onChange={e => setNewClass({...newClass, room: e.target.value})} placeholder="Eg 101 or 204" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Initial Enroll Count</label>
                      <input type="number" value={newClass.studentsCount} onChange={e => setNewClass({...newClass, studentsCount: e.target.value})} placeholder="0" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Assigned Class Teacher</label>
                    <input required type="text" value={newClass.teacher} onChange={e => setNewClass({...newClass, teacher: e.target.value})} placeholder="Teacher's Full Name" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Weekly Schedule Timeline</label>
                    <input required type="text" value={newClass.schedule} onChange={e => setNewClass({...newClass, schedule: e.target.value})} placeholder="Mon - Fri 8:00-15:00" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                </>
              )}

              {activeTab === 'subjects' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject Name</label>
                    <input required type="text" value={newSubject.name} onChange={e => setNewSubject({...newSubject, name: e.target.value})} placeholder="Eg Advanced Algebra" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject Code</label>
                      <input required type="text" value={newSubject.code} onChange={e => setNewSubject({...newSubject, code: e.target.value})} placeholder="Eg MATH202" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Hours Per Week</label>
                      <input required type="text" value={newSubject.hoursPerWeek} onChange={e => setNewSubject({...newSubject, hoursPerWeek: e.target.value})} placeholder="Eg 5h" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Assigned Instructor Teacher</label>
                    <input required type="text" value={newSubject.teacher} onChange={e => setNewSubject({...newSubject, teacher: e.target.value})} placeholder="Teacher Name" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Target Allocation</label>
                    <select value={newSubject.grade} onChange={e => setNewSubject({...newSubject, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                      <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option>
                    </select>
                  </div>
                </>
              )}

              {activeTab === 'timetable' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Time Slot Window</label>
                      <select value={newPeriod.time} onChange={e => setNewPeriod({...newPeriod, time: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700" required>
                        <option value="">Select Slot...</option>
                        <option>08:00 AM - 09:00 AM</option>
                        <option>09:00 AM - 10:00 AM</option>
                        <option>10:30 AM - 11:30 AM</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Target Week Day</label>
                      <select value={newPeriod.day} onChange={e => setNewPeriod({...newPeriod, day: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option value="monday">Monday</option><option value="tuesday">Tuesday</option><option value="wednesday">Wednesday</option><option value="thursday">Thursday</option><option value="friday">Friday</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject Title</label>
                    <input required type="text" value={newPeriod.subject} onChange={e => setNewPeriod({...newPeriod, subject: e.target.value})} placeholder="Eg Geometry" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Teacher</label>
                      <input required type="text" value={newPeriod.teacher} onChange={e => setNewPeriod({...newPeriod, teacher: e.target.value})} placeholder="Eg Mr. Anderson" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Room Location</label>
                      <input required type="text" value={newPeriod.room} onChange={e => setNewPeriod({...newPeriod, room: e.target.value})} placeholder="Eg Room 101 / Lab 3" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'exams' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Exam Evaluation Title</label>
                    <input required type="text" value={newExam.title} onChange={e => setNewExam({...newExam, title: e.target.value})} placeholder="Eg Finals Assessment Term 1" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Status Type</label>
                      <select value={newExam.type} onChange={e => setNewExam({...newExam, type: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Upcoming</option><option>Scheduled</option><option>Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Execution Date String</label>
                      <input required type="text" value={newExam.date} onChange={e => setNewExam({...newExam, date: e.target.value})} placeholder="Eg April 22 2026" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject Context</label>
                      <input required type="text" value={newExam.subject} onChange={e => setNewExam({...newExam, subject: e.target.value})} placeholder="Eg Civics" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Target</label>
                      <select value={newExam.grade} onChange={e => setNewExam({...newExam, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option>
                      </select>
                    </div>
                  </div>
                  {newExam.type === 'Completed' && (
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pass Metric Outcome Result</label>
                      <input required type="text" value={newExam.metric} onChange={e => setNewExam({...newExam, metric: e.target.value})} placeholder="Eg 5/8 Passed" className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  )}
                </>
              )}

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-2 text-sm font-semibold">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand hover:bg-brand/90 text-white rounded-lg transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer">
                  <Save size={14} /> Save Module
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          INTERACTIVE DYNAMIC EDIT MODAL CONFIGURATION LAYER
          ========================================================= */}
      {isEditModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">
                Edit {activeTab === 'classes' ? 'Class Section' : activeTab === 'subjects' ? 'Subject' : activeTab === 'timetable' ? 'Period Session' : 'Exam Details'}
              </h2>
              <button onClick={() => { setIsEditModalOpen(false); setEditingItem(null); }} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"><X size={18} /></button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {activeTab === 'classes' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Level</label>
                      <select value={editingItem.grade} onChange={e => setEditingItem({...editingItem, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Section</label>
                      <input required type="text" value={editingItem.section} onChange={e => setEditingItem({...editingItem, section: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Room No</label>
                      <input required type="text" value={editingItem.room} onChange={e => setEditingItem({...editingItem, room: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total Enrolled</label>
                      <input type="number" value={editingItem.studentsCount} onChange={e => setEditingItem({...editingItem, studentsCount: Number(e.target.value)})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Class Teacher</label>
                    <input required type="text" value={editingItem.teacher} onChange={e => setEditingItem({...editingItem, teacher: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Timeline Schedule</label>
                    <input required type="text" value={editingItem.schedule} onChange={e => setEditingItem({...editingItem, schedule: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                </>
              )}

              {activeTab === 'subjects' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject Name</label>
                    <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject Code</label>
                      <input required type="text" value={editingItem.code} disabled className="w-full border border-gray-200 bg-gray-100 px-3 py-2 rounded-lg text-sm outline-none opacity-70 cursor-not-allowed" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Hrs/Wk</label>
                      <input required type="text" value={editingItem.hoursPerWeek} onChange={e => setEditingItem({...editingItem, hoursPerWeek: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Assigned Teacher</label>
                    <input required type="text" value={editingItem.teacher} onChange={e => setEditingItem({...editingItem, teacher: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Allocation</label>
                    <select value={editingItem.grade} onChange={e => setEditingItem({...editingItem, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                      <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option>
                    </select>
                  </div>
                </>
              )}

              {activeTab === 'timetable' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Time Slot Window</label>
                      <input type="text" value={editingItem.time} disabled className="w-full border border-gray-200 bg-gray-100 px-3 py-2 rounded-lg text-sm outline-none opacity-70 cursor-not-allowed" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Day</label>
                      <input type="text" value={editingItem.day} disabled className="w-full border border-gray-200 bg-gray-100 px-3 py-2 rounded-lg text-sm outline-none capitalize opacity-70 cursor-not-allowed" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject Title</label>
                    <input required type="text" value={editingItem.subject} onChange={e => setEditingItem({...editingItem, subject: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Teacher</label>
                      <input required type="text" value={editingItem.teacher} onChange={e => setEditingItem({...editingItem, teacher: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Room Location</label>
                      <input required type="text" value={editingItem.room} onChange={e => setEditingItem({...editingItem, room: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'exams' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Exam Title</label>
                    <input required type="text" value={editingItem.title} onChange={e => setEditingItem({...editingItem, title: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Status Type</label>
                      <select value={editingItem.type} onChange={e => setEditingItem({...editingItem, type: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Upcoming</option><option>Scheduled</option><option>Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Date String</label>
                      <input required type="text" value={editingItem.date} onChange={e => setEditingItem({...editingItem, date: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Subject</label>
                      <input required type="text" value={editingItem.subject} onChange={e => setEditingItem({...editingItem, subject: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Grade Target</label>
                      <select value={editingItem.grade} onChange={e => setEditingItem({...editingItem, grade: e.target.value})} className="w-full border border-gray-200 bg-gray-50 p-2 rounded-lg text-sm outline-none cursor-pointer text-gray-700">
                        <option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option>
                      </select>
                    </div>
                  </div>
                  {editingItem.type === 'Completed' && (
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pass Metric Outcome Result</label>
                      <input required type="text" value={editingItem.metric || ''} onChange={e => setEditingItem({...editingItem, metric: e.target.value})} className="w-full border border-gray-200 bg-gray-50 px-3 py-2 rounded-lg text-sm outline-none focus:bg-white focus:border-brand transition-colors" />
                    </div>
                  )}
                </>
              )}

              <div className="pt-4 border-t border-gray-100 flex justify-end gap-2 text-sm font-semibold">
                <button type="button" onClick={() => { setIsEditModalOpen(false); setEditingItem(null); }} className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand hover:bg-brand/90 text-white rounded-lg transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer">
                  <Save size={14} /> Update Module
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}