import StatCard from '../components/dashboard/StatCard';
import AttendanceChart from '../components/dashboard/AttendanceChart';
import FeeChart from '../components/dashboard/FeeChart';
import RecentActivity from '../components/dashboard/RecentActivity';
import { Users, BookOpen, GraduationCap, IndianRupee } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      </div> <h1 className="text-xl font-bold text-gray-800">Welcome Back, Elena Here's What's Happening today </h1>


      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Students" value="1,250" trend="+3.5%" icon={<Users />} />
        <StatCard title="Total Staff" value="85" trend="+1.2%" icon={<GraduationCap />} />
        <StatCard title="Total Classes" value="48" trend="+0.8%" icon={<BookOpen />} />
        <StatCard title="Total Revenue" value="₹152k" trend="+5.1%" icon={<IndianRupee />} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Attendance Overview</h2>
          <AttendanceChart />
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Fee Collection</h2>
          <FeeChart />
        </div>
      </div>

      {/* Activity and Approvals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <RecentActivity />
      </div>
    </div>
  );
}