export default function StatCard({ title, value, trend, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        <p className="text-xs font-medium text-green-500 mt-1">{trend}</p>
      </div>
      <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-brand">
        {icon}
      </div>
    </div>
  );
}