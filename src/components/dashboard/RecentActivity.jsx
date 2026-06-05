import { Check, X, UserPlus, CreditCard } from 'lucide-react';

export default function RecentActivity() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 col-span-1 lg:col-span-2">

      {/* Recent Activity Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Recent Activity</h2>
            <p className="text-xs text-gray-500">Live update from today</p>
          </div>
          <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full">
            4 New
          </span>
        </div>

        <div className="space-y-6">
          <div className="flex items-start">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-4 mt-1">
              <UserPlus size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">
                Liam Smith admitted to Grade 5
              </p>
              <p className="text-xs text-gray-400 mt-1">
                AE Admin Elena • 3 minutes ago
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4 mt-1">
              <CreditCard size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">
                Emily Brown paid fee for Term 1
              </p>
              <p className="text-xs text-gray-400 mt-1">
                EB Emily Brown • 12 minutes ago
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-4 mt-1">
              <UserPlus size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">
                Emily Brown admitted to Grade 6
              </p>
              <p className="text-xs text-gray-400 mt-1">
                AE Admin Elena • 25 minutes ago
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4 mt-1">
              <CreditCard size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">
                Emily Brown paid fee for Term 2
              </p>
              <p className="text-xs text-gray-400 mt-1">
                EB Emily Brown • 1 hour ago
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Approvals Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Pending Approvals
              <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs ml-2">
                3
              </span>
            </h2>
            <p className="text-xs text-gray-500">Require your action</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border border-gray-100 rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-bold text-gray-800">
                  Sarah Connor
                </p>
                <p className="text-xs text-gray-500 mb-1">Leave</p>
                <p className="text-xs text-gray-600">
                  Medical leave request for 3 days
                </p>
              </div>

              <div className="flex space-x-2">
                <button className="w-8 h-8 rounded bg-green-100 text-green-600 flex items-center justify-center hover:bg-green-200 transition-colors">
                  <Check size={16} />
                </button>

                <button className="w-8 h-8 rounded bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200 transition-colors">
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="border border-gray-100 rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-bold text-gray-800">
                  New Admission Request
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  A new admission request has been submitted for Grade 5
                </p>
              </div>

              <div className="flex flex-col space-y-2">
                <button className="px-3 py-1 text-xs font-medium bg-brand text-white rounded hover:bg-indigo-700 transition-colors">
                  Approve
                </button>

                <button className="px-3 py-1 text-xs font-medium bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors">
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}