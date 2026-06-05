import { useState } from 'react';
import { Download, BarChart3, DollarSign, CalendarCheck, TrendingUp, Award, AlertTriangle, CheckSquare, CreditCard } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { mockAcademicPerformance, mockFinancialAnalytics, mockAttendanceAnalytics } from '../data/mockUserData';

export default function ReportManagement() {
  const [activeTab, setActiveTab] = useState('academic'); // Tabs: academic | financial | attendance

  const PIE_COLORS = ['#E59B33', '#F87171', '#60A5FA', '#FBBF24', '#A78BFA'];

  // =========================================================
  // CORE EXCEL / CSV ANALYTICS REPORT EXPORT ENGINE
  // =========================================================
  const handleExportCSV = () => {
    let csvRows = [];

    if (activeTab === 'academic') {
      csvRows.push(["--- ACADEMIC PERFORMANCE SUMMARY ---"]);
      csvRows.push(["Overall Average", mockAcademicPerformance.metrics.overallAverage]);
      csvRows.push(["Pass Rate", mockAcademicPerformance.metrics.passRate]);
      csvRows.push(["Top Performing Student", mockAcademicPerformance.metrics.topScore]);
      csvRows.push(["At Risk Student Count", mockAcademicPerformance.metrics.riskStudents]);
      csvRows.push([]);
      
      csvRows.push(["Subject Wise Breakdown", "Average Score (%)"]);
      mockAcademicPerformance.subjectAverages.forEach(s => csvRows.push([s.name, `${s.score}%`]));
      csvRows.push([]);
      
      csvRows.push(["Grade Distribution", "Pass Rate (%)", "Fail Rate (%)"]);
      mockAcademicPerformance.gradeDistribution.forEach(g => csvRows.push([g.grade, `${g.Pass}%`, `${g.Fail}%`]));

    } else if (activeTab === 'financial') {
      csvRows.push(["--- FINANCIAL REVENUE REPORT ---"]);
      csvRows.push(["Total Revenue Collected", mockFinancialAnalytics.metrics.totalCollected]);
      csvRows.push(["Pending/Unpaid Dues", mockFinancialAnalytics.metrics.pendingDues]);
      csvRows.push(["Total Overdue Balance", mockFinancialAnalytics.metrics.overdueAmount]);
      csvRows.push([]);

      csvRows.push(["Monthly Collection Timeline", "Revenue Value ($k)"]);
      mockFinancialAnalytics.monthlyCollection.forEach(m => csvRows.push([m.month, `$${m.Collection}k`]));
      csvRows.push([]);

      csvRows.push(["Fee Allocations Share Category", "Percentage Share (%)"]);
      mockFinancialAnalytics.categoryShare.forEach(c => csvRows.push([c.name, `${c.value}%`]));

    } else if (activeTab === 'attendance') {
      csvRows.push(["--- ATTENDANCE REGISTRY TRENDS ---"]);
      csvRows.push(["Overall Attendance Rate", mockAttendanceAnalytics.metrics.overallAttendance]);
      csvRows.push(["Present Rate Baseline", mockAttendanceAnalytics.metrics.presentRate]);
      csvRows.push(["Absenteeism Rate", mockAttendanceAnalytics.metrics.absentRate]);
      csvRows.push(["Late Arrivals Flagged", mockAttendanceAnalytics.metrics.lateArrivals]);
      csvRows.push([]);

      csvRows.push(["Monthly Operational Trend", "Students Attendance (%)", "Staff Attendance (%)"]);
      mockAttendanceAnalytics.monthlyTrend.forEach(t => csvRows.push([t.month, `${t.Students}%`, `${t.Staff}%`]));
      csvRows.push([]);

      csvRows.push(["Attendance Distribution Status", "Breakdown Value (%)"]);
      mockAttendanceAnalytics.breakdown.forEach(b => csvRows.push([b.name, `${b.value}%`]));
    }

    // Convert data fields matrix array into smooth parse strings comma-separated lines
    const csvContent = "data:text/csv;charset=utf-8," 
      + csvRows.map(rowArray => rowArray.map(val => `"${String(val).replace(/"/g, '""')}"`).join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab}_analytical_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-left">
      {/* View Title Framing Block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Report & Analysis</h1>
          <p className="text-sm text-gray-500 mt-1">Comprehensive school performance insights and export tools</p>
        </div>
        
        {/* Bound handleExportCSV engine onto click event listener */}
        <button 
          onClick={handleExportCSV}
          className="flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow-sm self-start sm:self-auto cursor-pointer"
        >
          <Download size={16} /> Export Data View
        </button>
      </div>

      {/* Primary Analytics Tab Switch Matrix */}
      <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap">
        <button
          onClick={() => setActiveTab('academic')}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'academic' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <BarChart3 size={16} /> Academic Reports
        </button>
        <button
          onClick={() => setActiveTab('financial')}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'financial' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <DollarSign size={16} /> Financial Reports
        </button>
        <button
          onClick={() => setActiveTab('attendance')}
          className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'attendance' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <CalendarCheck size={16} /> Attendance Analysis
        </button>
      </div>

      {/* =========================================================
          MODULE 1: ACADEMIC PERFORMANCE SUMMARY
          ========================================================= */}
      {activeTab === 'academic' && (
        <div className="space-y-6">
          {/* Card Performance Summary Block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase">Overall Average</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{mockAcademicPerformance.metrics.overallAverage}</h3>
                <span className="text-[11px] text-green-600 font-semibold mt-1 block">↑ 2.3% vs last term</span>
              </div>
              <div className="w-10 h-10 bg-brand-light text-brand rounded-lg flex items-center justify-center"><TrendingUp size={20} /></div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase">Pass Rate</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{mockAcademicPerformance.metrics.passRate}</h3>
                <span className="text-[11px] text-green-600 font-semibold mt-1 block">↑ 1.8% vs last term</span>
              </div>
              <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center"><CheckSquare size={20} /></div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase">Top Score Student</p>
                <h3 className="text-base font-bold text-gray-800 mt-2 truncate max-w-[140px]">{mockAcademicPerformance.metrics.topScore}</h3>
                <span className="text-[11px] text-gray-400 font-medium mt-0.5 block">Olivia W. • Grade 6</span>
              </div>
              <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-lg flex items-center justify-center"><Award size={20} /></div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase">Risk Students</p>
                <h3 className="text-2xl font-bold text-red-600 mt-1">{mockAcademicPerformance.metrics.riskStudents}</h3>
                <span className="text-[11px] text-gray-400 font-medium mt-1 block">Below 60% term average</span>
              </div>
              <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center"><AlertTriangle size={20} /></div>
            </div>
          </div>

          {/* Visual Analysis Metric Graphs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-4">Subject Wise Average Performance</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockAcademicPerformance.subjectAverages} barSize={28}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                    <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                    <Tooltip cursor={{fill: '#F9FAFB'}} formatter={(value) => `${value}%`} />
                    <Bar dataKey="score" fill="#E59B33" radius={[6, 6, 0, 0]} name="Average Score %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-4">Pass / Fail Rate by Grade</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockAcademicPerformance.gradeDistribution} barSize={24}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="grade" tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                    <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Legend iconType="circle" wrapperStyle={{fontSize: 12, pt: 10}} />
                    <Bar dataKey="Pass" stackId="a" fill="#818CF8" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="Fail" stackId="a" fill="#F87171" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODULE 2: FINANCIAL PERFORMANCE SUMMARY
          ========================================================= */}
      {activeTab === 'financial' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase">Total Revenue Collected</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{mockFinancialAnalytics.metrics.totalCollected}</h3>
                <span className="text-[11px] text-green-600 font-semibold mt-1 block">↑ 8.2% vs last year</span>
              </div>
              <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center"><DollarSign size={20} /></div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase">Pending Dues</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{mockFinancialAnalytics.metrics.pendingDues}</h3>
                <span className="text-[11px] text-amber-600 font-medium mt-1 block">{mockFinancialAnalytics.metrics.pendingCount} Students outstanding</span>
              </div>
              <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center"><AlertTriangle size={20} /></div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase">Overdue Amounts</p>
                <h3 className="text-2xl font-bold text-red-600 mt-1">{mockFinancialAnalytics.metrics.overdueAmount}</h3>
                <span className="text-[11px] text-red-500 font-medium mt-1 block">{mockFinancialAnalytics.metrics.overdueCount} Accounts critical</span>
              </div>
              <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center"><CreditCard size={20} /></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-4">Monthly Collection Fee ($)</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockFinancialAnalytics.monthlyCollection} barSize={20}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 11}} />
                    <YAxis tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 11}} formatter={(value) => `$${value}k`} />
                    <Tooltip formatter={(value) => `$${value},000`} />
                    <Bar dataKey="Collection" fill="#A78BFA" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <h3 className="text-sm font-bold text-gray-700 mb-2">Fee by Category Share</h3>
              <div className="h-56 w-full flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mockFinancialAnalytics.categoryShare}
                      cx="50%" cy="50%"
                      innerRadius={60} outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {mockFinancialAnalytics.categoryShare.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute font-black text-xl text-gray-700">$525k</div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-500 border-t border-gray-50 pt-3">
                {mockFinancialAnalytics.categoryShare.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 truncate">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{backgroundColor: PIE_COLORS[idx]}}></span>
                    <span className="truncate">{item.name} ({item.value}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODULE 3: ATTENDANCE ANALYSIS SUMMARY
          ========================================================= */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-xs font-semibold text-gray-400 uppercase">Overall Attendance</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">{mockAttendanceAnalytics.metrics.overallAttendance}</h3>
              <span className="text-[11px] text-green-600 font-semibold block mt-1">↑ 1.5% vs last month</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-xs font-semibold text-gray-400 uppercase">Present Rate Baseline</p>
              <h3 className="text-2xl font-bold text-green-600 mt-1">{mockAttendanceAnalytics.metrics.presentRate}</h3>
              <span className="text-[11px] text-gray-400 font-medium block mt-1">Avg across all classes</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-xs font-semibold text-gray-400 uppercase">Absent Rate</p>
              <h3 className="text-2xl font-bold text-red-500 mt-1">{mockAttendanceAnalytics.metrics.absentRate}</h3>
              <span className="text-[11px] text-red-500 font-semibold block mt-1">↓ 0.8% vs last month</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-xs font-semibold text-gray-400 uppercase">Late Arrivals</p>
              <h3 className="text-2xl font-bold text-amber-500 mt-1">{mockAttendanceAnalytics.metrics.lateArrivals}</h3>
              <span className="text-[11px] text-gray-400 font-medium block mt-1">Flagged this term</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-4">Monthly Attendance: Students vs Staff (%)</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockAttendanceAnalytics.monthlyTrend}>
                    <defs>
                      <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#818CF8" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#818CF8" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorStaff" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F472B6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#F472B6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 11}} />
                    <YAxis domain={[60, 100]} tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 11}} formatter={(value) => `${value}%`} />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Legend iconType="circle" wrapperStyle={{fontSize: 12}} />
                    <Area type="monotone" dataKey="Students" stroke="#818CF8" strokeWidth={2} fillOpacity={1} fill="url(#colorStudents)" />
                    <Area type="monotone" dataKey="Staff" stroke="#F472B6" strokeWidth={2} fillOpacity={1} fill="url(#colorStaff)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <h3 className="text-sm font-bold text-gray-700 mb-2">Attendance Breakdown Profile</h3>
              <div className="h-56 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mockAttendanceAnalytics.breakdown}
                      cx="50%" cy="50%"
                      innerRadius={0} outerRadius={75}
                      dataKey="value"
                    >
                      {mockAttendanceAnalytics.breakdown.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-500 border-t border-gray-50 pt-3">
                {mockAttendanceAnalytics.breakdown.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{backgroundColor: item.color}}></span>
                    <span>{item.name} ({item.value}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}