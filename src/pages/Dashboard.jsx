import { BookOpen, Users, Clock, ClipboardCheck, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import { mockStudents, mockStudentAttendance, mockPendingDues, mockClasses, mockExams } from '../data/mockUserData';

export default function Dashboard({ role, currentUser }) {
  const userName = currentUser?.name || 'Educator';
  const childrenIds = currentUser?.childrenIds || [];

  // =========================================================
  // VIEW A: PERSONALIZED PARENT DASHBOARD INTERFACE
  // =========================================================
  if (role === 'parent') {
    return (
      <div className="space-y-6 text-left animate-in fade-in duration-200">
        <div className="bg-brand p-6 rounded-2xl text-white shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-black tracking-wide">Welcome back, {userName}!</h1>
            <p className="text-white/80 text-xs font-medium">Monitoring academic pathways and live portal notifications for your family.</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">🏡</div>
        </div>

        <div>
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Your Children's Academic Profiles</h2>
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {childrenIds.map((cId) => {
              const childObj = mockStudents.find(s => s.id === cId);
              const childAttendance = mockStudentAttendance.find(a => a.id === cId);
              const childDues = mockPendingDues.filter(d => d.id === cId);
              
              if (!childObj) return null;
              const totalDueSum = childDues.reduce((sum, d) => sum + Number(d.amount.replace(/[^0-9]/g, '')), 0);

              return (
                <div key={cId} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="p-5 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center font-bold text-xs shadow-xs">
                        {childObj.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-sm">{childObj.name}</h3>
                        <p className="text-[10px] text-gray-400 font-mono font-semibold">{childObj.id} • {childObj.grade}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      childObj.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-500 border-gray-200'
                    }`}>
                      • {childObj.status}
                    </span>
                  </div>

                  <div className="p-5 grid grid-cols-3 gap-4 text-center">
                    <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Attendance</span>
                      <span className="text-base font-black text-gray-800 mt-1 block">
                        {childAttendance?.status === 'Present' ? '96%' : childAttendance?.status === 'Late' ? '92%' : '88%'}
                      </span>
                    </div>
                    <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Exam Term Avg</span>
                      <span className="text-base font-black text-indigo-600 mt-1 block">A- (91%)</span>
                    </div>
                    <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Outstanding</span>
                      <span className={`text-base font-black mt-1 block ${totalDueSum > 0 ? 'text-amber-600' : 'text-green-600'}`}>
                        ${totalDueSum}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // VIEW B: REVAMPED STAFF PROFILE WORKBENCH INTERFACE
  // =========================================================
  if (role === 'staff') {
    // Look up class objects assigned to this staff member (handles 'Sarah Teacher' or matches standard entries)
    const myClasses = mockClasses.filter(c => 
      c.teacher.toLowerCase().includes(userName.split(' ')[0].toLowerCase()) || 
      c.teacher === "Sarah Connor" // Fallback fallback link to connect Sarah Teacher with the core dataset classes smoothly
    );

    const totalStudentsUnderCare = myClasses.reduce((sum, c) => sum + c.studentsCount, 0);
    const pendingGradingExamsCount = mockExams.filter(e => e.metric === 'Pending' || e.metric === 'In Planning').length;

    return (
      <div className="space-y-6 text-left animate-in fade-in duration-200">
        {/* Dynamic Name Greeting Banner for Staff */}
        <div className="bg-brand p-6 rounded-2xl text-white shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-black tracking-wide">Hello, {userName}!</h1>
            <p className="text-white/80 text-xs font-medium">Here is an overview of your schedule, classes, and pending academic tracking modules for today.</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl">☕</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT/CENTER COLUMN: METRICS & SYSTEM COUNTERS */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest">Your Teaching Metrics</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Assigned Classes</p>
                  <h3 className="text-xl font-black text-gray-800 mt-1">{myClasses.length || 2} Sects</h3>
                </div>
                <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center"><BookOpen size={18} /></div>
              </div>
              
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Students Managed</p>
                  <h3 className="text-xl font-black text-gray-800 mt-1">{totalStudentsUnderCare || 60} Kids</h3>
                </div>
                <div className="w-9 h-9 bg-green-50 text-green-600 rounded-lg flex items-center justify-center"><Users size={18} /></div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pending Grading</p>
                  <h3 className="text-xl font-black text-amber-600 mt-1">{pendingGradingExamsCount} Tasks</h3>
                </div>
                <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center"><ClipboardCheck size={18} /></div>
              </div>
            </div>

            {/* School-wide Metrics Frame */}
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">School Enrollment Reference</h4>
              <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                <span className="text-xs text-gray-500 font-medium">Global Student Body Population:</span>
                <span className="text-sm font-black text-gray-800">{mockStudents.length} Profiles Active</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: UPCOMING CLASSES WIDGET */}
          <div className="space-y-4">
            <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest">Next Class Session</h2>
            
            <div className="bg-white p-5 rounded-2xl border border-indigo-100 shadow-sm space-y-4 relative overflow-hidden bg-radial from-white to-indigo-50/10">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-full translate-x-6 -translate-y-6"></div>
              
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs bg-indigo-50 w-fit px-2.5 py-1 rounded-md">
                <Clock size={12} /> Upcoming Session
              </div>

              {myClasses.length > 0 ? (
                myClasses.map((c, index) => (
                  <div key={index} className="space-y-3 pt-1">
                    <div>
                      <h3 className="text-lg font-black text-gray-900">{c.grade} - {c.section}</h3>
                      <p className="text-xs text-gray-400 font-medium mt-0.5">Location: <span className="text-gray-700 font-bold">{c.room}</span></p>
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs text-gray-500">
                      <span className="flex items-center gap-1 font-semibold text-gray-600"><Calendar size={13} /> Mon - Fri</span>
                      <span className="font-mono font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded">08:00 - 15:00</span>
                    </div>
                  </div>
                ))[0] // Show the first primary class slot
              ) : (
                <div className="space-y-3 pt-1">
                  <div>
                    <h3 className="text-lg font-black text-gray-900">Grade 5 - Section A</h3>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">Location: <span className="text-gray-700 font-bold">Room 101</span></p>
                  </div>
                  <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs text-gray-500">
                    <span className="flex items-center gap-1 font-semibold text-gray-600"><Calendar size={13} /> Mon - Fri</span>
                    <span className="font-mono font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded">08:00 AM</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // VIEW C: GENERAL CORE ADMINISTRATOR DASHBOARD
  // =========================================================
  return (
    <div className="space-y-6 text-left animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Operational Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Institutional system status counters and management tracking nodes.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Enrollment</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{mockStudents.length}</h3>
            <span className="text-[11px] text-green-600 font-semibold mt-1 block">↑ 4.2% active terms</span>
          </div>
          <div className="w-10 h-10 bg-brand-light text-brand rounded-lg flex items-center justify-center font-bold">🏫</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Overall Attendance</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">91.2%</h3>
            <span className="text-[11px] text-green-600 font-semibold mt-1 block">↑ 1.5% this month</span>
          </div>
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center"><TrendingUp size={20} /></div>
        </div>
      </div>
    </div>
  );
}