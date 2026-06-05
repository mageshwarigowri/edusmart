import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const feeData = [
  { month: 'Jan', Collected: 40 },
  { month: 'Feb', Collected: 70 },
  { month: 'Mar', Collected: 60 },
  { month: 'Apr', Collected: 45 },
  { month: 'May', Collected: 90 },
  { month: 'Jun', Collected: 50 },
];

export default function FeeChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={feeData} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
          <Tooltip cursor={{fill: '#F3F4F6'}} />
          <Bar dataKey="Collected" fill="#A78BFA" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}