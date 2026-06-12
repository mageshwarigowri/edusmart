import { useState } from 'react';
import { Pencil, Trash2, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

export default function AcademicManagement({ role, childId, examsList, setExamsList, onNotify }) {
  const [expandedId, setExpandedExamId] = useState(null);

  // Mock student details map
  const defaultPerformanceSheets = {
    'STU-24001': { score: "94 / 100", status: "Pass" },
    'STU-24002': { score: "87 / 100", status: "Pass" },
    'STU-24003': { score: "38 / 100", status: "Fail" }
  };

  const handleUpdateScoresTrigger = (examId, examTitle) => {
    if (onNotify) {
      onNotify(childId, `Academic marksheets finalized for entry: ${examTitle}. Performance values processed successfully.`);
    }
    alert("Marks database modifications compiled! Outbound notification dispatches running.");
  };

  return (
    <div className="space-y-4 text-left">
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs">
        <h3 className="text-base font-bold text-gray-800">Examination Performance Records</h3>
        <p className="text-xs text-gray-400 mt-0.5">Parent logs isolate and show data matching individual student nodes exclusively.</p>
      </div>

      <div className="space-y-3">
        {examsList.map((exam) => {
          const isExpanded = expandedId === exam.id;
          return (
            <div key={exam.id} className="bg-white rounded-xl border border-gray-100 shadow-inner overflow-hidden">
              <div 
                onClick={() => setExpandedExamId(isExpanded ? null : exam.id)}
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50/50 select-none text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand/10 text-brand rounded-lg flex items-center justify-center"><Calendar size={16} /></div>
                  <div>
                    <h4 className="font-bold text-gray-900">{exam.title}</h4>
                    <p className="text-[10px] text-gray-400">{exam.details}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {role !== 'parent' && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleUpdateScoresTrigger(exam.id, exam.title); }} 
                      className="px-2 py-1 border border-brand text-brand hover:bg-brand hover:text-white rounded text-[10px] font-bold cursor-pointer transition-colors"
                    >
                      Publish Updates
                    </button>
                  )}
                  <span className="font-black text-gray-700">{role === 'parent' ? defaultPerformanceSheets[childId]?.score || 'Pending' : exam.metric}</span>
                </div>
              </div>

              {isExpanded && role !== 'parent' && (
                <div className="bg-gray-50 p-4 border-t border-gray-100 text-[11px]">
                  <div className="font-bold text-gray-400 uppercase mb-2">Full Class View Sheet Ledger</div>
                  <div className="space-y-1.5">
                    {Object.keys(defaultPerformanceSheets).map(sId => (
                      <div key={sId} className="flex justify-between bg-white p-2 rounded border border-gray-100 font-medium">
                        <span className="font-mono text-gray-400">{sId}</span>
                        <span className="font-bold text-gray-800">{defaultPerformanceSheets[sId].score}</span>
                        <span className="text-brand font-bold">{defaultPerformanceSheets[sId].status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}