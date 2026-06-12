// =========================================================
// 1. CORE RELATIONAL USERS LAYERS (CLEANED UNIQUE IDs)
// =========================================================
export const mockStudents = [
  { id: "STU-24001", name: "Alex Johnson", email: "alex.j@example.com", grade: "Grade 5-A", guardian: "Michael Johnson", status: "Active", joined: "Oct 24, 2023" },
  { id: "STU-24002", name: "Sarah Williams", email: "sarah.w@example.com", grade: "Grade 6-B", guardian: "Emma Williams", status: "Inactive", joined: "Oct 22, 2023" },
  { id: "STU-24003", name: "David Chen", email: "david.c@example.com", grade: "Grade 4-A", guardian: "Robert Chen", status: "Active", joined: "Oct 18, 2023" },
  { id: "STU-24004", name: "Maya Patel", email: "maya.p@example.com", grade: "Grade 7-C", guardian: "Sanjay Patel", status: "Active", joined: "Oct 15, 2023" },
  { id: "STU-24005", name: "Liam Smith", email: "liam.smith@edusmart.edu", grade: "Grade 5-A", guardian: "Robert Parent", status: "Active", joined: "Jan 12, 2026" },
  { id: "STU-24006", name: "Noah Johnson", email: "noah.j@edusmart.edu", grade: "Grade 5-B", guardian: "Robert Parent", status: "Active", joined: "Feb 05, 2026" },
  { id: "STU-24007", name: "Emily Brown", email: "emily.b@edusmart.edu", grade: "Grade 6-A", guardian: "Thomas Brown", status: "Active", joined: "Mar 15, 2026" }
];

export const mockStaff = [
  { id: "EMP-1001", name: "James Anderson", email: "j.anderson@school.edu", role: "Senior Teacher", subjects: "Algebra, Geometry", status: "Active", joined: "Aug 15, 2018" },
  { id: "EMP-1002", name: "Priya Sharma", email: "p.sharma@school.edu", role: "Head of Department", subjects: "Physics, Chemistry", status: "Active", joined: "Aug 20, 2021" },
  { id: "EMP-1003", name: "Robert Hughes", email: "r.hughes@school.edu", role: "Teacher", subjects: "Literature, Writing", status: "Active", joined: "Jul 01, 2015" },
  { id: "EMP-1004", name: "Elena Rodriguez", email: "e.rodriguez@school.edu", role: "Teacher", subjects: "History, Civics", status: "On Leave", joined: "Sep 10, 2022" },
  { id: "EMP-1005", name: "Marcus Adebayo", email: "m.adebayo@school.edu", role: "Coach", subjects: "PE, Sports", status: "Active", joined: "Jan 12, 2019" }
];

export const mockParents = [
  { id: "PAR-3001", name: "Michael Johnson", email: "michael.j@example.com", phone: "+1 (555) 234-5678", childrenIds: ["STU-24001"], status: "Active", joined: "Oct 24, 2023" },
  { id: "PAR-3002", name: "Emma Williams", email: "emma.w@example.com", phone: "+1 (555) 987-6543", childrenIds: ["STU-24002"], status: "Inactive", joined: "Oct 22, 2023" },
  { id: "PAR-3003", name: "Robert Chen", email: "robert.c@example.com", phone: "+1 (555) 345-6789", childrenIds: ["STU-24003"], status: "Active", joined: "Oct 18, 2023" },
  { id: "PAR-3004", name: "Sanjay Patel", email: "sanjay.p@example.com", phone: "+1 (555) 876-5432", childrenIds: ["STU-24004"], status: "Active", joined: "Oct 15, 2023" },
  { id: "PAR-3005", name: "Robert Parent", email: "parent@edusmart.com", phone: "+1 (555) 789-0123", childrenIds: ["STU-24005", "STU-24006"], status: "Active", joined: "Sep 29, 2023" }
];

// =========================================================
// 2. ATTENDANCE REGISTRY MATRICES
// =========================================================
export const mockStudentAttendance = [
  { id: "STU-24001", name: "Alex Johnson", class: "Grade 5-A", status: "Present", remarks: "On time" },
  { id: "STU-24002", name: "Sarah Williams", class: "Grade 6-B", status: "Late", remarks: "10 mins late" },
  { id: "STU-24003", name: "David Chen", class: "Grade 4-A", status: "Present", remarks: "" },
  { id: "STU-24004", name: "Maya Patel", class: "Grade 7-C", status: "Present", remarks: "" },
  { id: "STU-24005", name: "Liam Smith", class: "Grade 5-A", status: "Present", remarks: "On time" },
  { id: "STU-24006", name: "Noah Johnson", class: "Grade 5-B", status: "Present", remarks: "On time" },
  { id: "STU-24007", name: "Emily Brown", class: "Grade 6-A", status: "Absent", remarks: "Unexcused" }
];

export const mockStaffAttendance = [
  { id: "EMP-1001", name: "James Anderson", department: "Mathematics", role: "Senior Teacher", status: "Present", remarks: "" },
  { id: "EMP-1002", name: "Priya Sharma", department: "Science", role: "Head of department", status: "Present", remarks: "" },
  { id: "EMP-1003", name: "Robert Hughes", department: "English", role: "Teacher", status: "Absent", remarks: "" },
  { id: "EMP-1004", name: "Elena Rodriguez", department: "History", role: "Teacher", status: "Late", remarks: "" }
];

// =========================================================
// 3. FINANCIAL & INVOICING DATA MODULES
// =========================================================
export const mockFeeCategories = [
  { name: "Tuition Fee", grade: "Grade 3-5", amount: "$5,200", period: "Annual" },
  { name: "Activity Fee", grade: "Grade 3-8", amount: "$800", period: "Annual" },
  { name: "Transport Fee", grade: "Grade 3-8", amount: "$1,200", period: "Annual" },
  { name: "Library Fee", grade: "Grade 3-8", amount: "$400", period: "Annual" },
  { name: "Lab Fee", grade: "Grade 6-8", amount: "$600", period: "Annual" },
  { name: "Sports Fee", grade: "Grade 3-8", amount: "$350", period: "Quarterly" }
];

export const mockFeePayments = [
  { id: "STU-24001", student: "Alex Johnson", grade: "Grade 5-A", type: "Tuition", receipt: "REC-8821", amount: "$2,500", date: "2026-04-01", status: "Paid", method: "Online" },
  { id: "STU-24002", student: "Sarah Williams", grade: "Grade 6-B", type: "Transport", receipt: "REC-8822", amount: "$450", date: "2026-04-02", status: "Paid", method: "Cash" },
  { id: "STU-24005", student: "Liam Smith", grade: "Grade 5-A", type: "Tuition", receipt: "REC-9382", amount: "$1,200", date: "2026-04-01", status: "Paid", method: "Online" },
  { id: "STU-24006", student: "Noah Johnson", grade: "Grade 5-B", type: "Transport", receipt: "REC-9385", amount: "$350", date: "2026-04-03", status: "Paid", method: "Online" }
];

export const mockPendingDues = [
  { id: "STU-24003", student: "David Chen", grade: "Grade 4-A", type: "Exam Fee", amount: "$150", overdueDays: "4 Days", date: "2026-04-15", status: "Pending" },
  { id: "STU-24004", student: "Maya Patel", grade: "Grade 7-C", type: "Tuition", amount: "$1,800", overdueDays: "14 Days", date: "2026-04-10", status: "Overdue" },
  { id: "STU-24005", student: "Liam Smith", grade: "Grade 5-A", type: "Lab Fee", amount: "$150", overdueDays: "12 Days", date: "2026-04-10", status: "Pending" },
  { id: "STU-24006", student: "Noah Johnson", grade: "Grade 5-B", type: "Library Fee", amount: "$50", overdueDays: "-", date: "2026-04-12", status: "Pending" }
];

// =========================================================
// 4. DOCUMENTATION MANAGEMENT SHEETS
// =========================================================
export const mockDocumentMetrics = {
  totalDocs: 12,
  certificates: 3,
  studentRecords: 9,
  otherFiles: 4
};

export const mockAllDocuments = [
  { id: "DOC-01", title: "Enrollment Certificate - Liam Smith", user: "Liam Smith", date: "2026-03-01", size: "245KB", author: "Admin Office", category: "records", type: "Certificates" },
  { id: "DOC-02", title: "Student ID - Noah Johnson", user: "Noah Johnson", date: "2026-04-01", size: "95KB", author: "Admin Office", category: "records", type: "ID Card" },
  { id: "DOC-03", title: "Grade 5 Report Card - Alex Johnson", user: "Alex Johnson", date: "2026-03-10", size: "175KB", author: "Sarah Connor", category: "records", type: "Report Card" },
  { id: "DOC-04", title: "School Calendar 2026", user: "All Students", date: "2026-01-10", size: "520KB", author: "Principal", category: "other", type: "Other" },
  { id: "DOC-05", title: "Staff Handbook 2026", user: "All Staff", date: "2026-01-05", size: "1.2MB", author: "HR Department", category: "other", type: "Other" }
];

export const mockCertificateCards = [
  { id: "CERT-01", title: "Merit Certificate", student: "Alex Johnson", date: "2026-03-15", badge: "Merit" },
  { id: "CERT-02", title: "Completion Certificate", student: "Liam Smith", date: "2026-03-15", badge: "Completion" },
  { id: "CERT-03", title: "Attendance Certificate", student: "Noah Johnson", date: "2026-03-15", badge: "Attendance" }
];

// =========================================================
// 5. ACADEMIC & SYLLABUS MANAGEMENT
// =========================================================
export const mockClasses = [
  { id: "CLS-01", grade: "Grade 5", section: "Section A", room: "Room 101", studentsCount: 32, teacher: "Sarah Connor", schedule: "Mon - Fri 8:00-15:00" },
  { id: "CLS-02", grade: "Grade 5", section: "Section B", room: "Room 205", studentsCount: 28, teacher: "Lisa Park", schedule: "Mon - Fri 8:00-15:30" }
];

export const mockSubjects = [
  { code: "MATH101", name: "Mathematics", teacher: "Sarah Connor", hoursPerWeek: "5h", grade: "Grade 5" }
];

export const mockExams = [
  { id: "EX-01", title: "Term 1 Mathematics Assessment", type: "Completed", details: "2026-04-10 • Grade 5-A • Mathematics", metric: "5/5 Passed" },
  { id: "EX-02", title: "General Sciences Exam", type: "Completed", details: "2026-04-12 • Grade 5-B • Sciences", metric: "4/5 Passed" }
];

export const mockTimetable = [
  {
    time: "08:00 AM - 09:00 AM",
    monday: { subject: "Mathematics", teacher: "Mr. Anderson", room: "Room 101" },
    tuesday: { subject: "Physics", teacher: "Dr. Banner", room: "Lab 3" },
    wednesday: { subject: "English Lit.", teacher: "Mrs. Smith", room: "Room 205" },
    thursday: { subject: "World History", teacher: "Mr. Jones", room: "Room 110" },
    friday: { subject: "Mathematics", teacher: "Mr. Anderson", room: "Room 101" }
  }
];

// =========================================================
// 6. ANALYTICS & RECHARTS GRAPH COMPILERS
// =========================================================
export const mockAcademicPerformance = {
  metrics: { overallAverage: "81.2%", passRate: "92.6%", topScore: "Alex Johnson (96.4%)", riskStudents: 14 },
  subjectAverages: [
    { name: "Maths", score: 78 },
    { name: "English", score: 74 },
    { name: "History", score: 68 },
    { name: "Arts", score: 88 },
    { name: "PE", score: 94 },
    { name: "Science", score: 82 }
  ],
  gradeDistribution: [
    { grade: "Grade 3", Pass: 94, Fail: 6 },
    { grade: "Grade 4", Pass: 90, Fail: 10 },
    { grade: "Grade 5", Pass: 92, Fail: 8 },
    { grade: "Grade 6", Pass: 88, Fail: 12 }
  ]
};

export const mockFinancialAnalytics = {
  metrics: { totalCollected: "$525k", pendingDues: "$48k", overdueAmount: "$25k", pendingCount: 24, overdueCount: 12 },
  monthlyCollection: [
    { month: "Jan", Collection: 40 }, { month: "Feb", Collection: 66 }, { month: "Mar", Collection: 58 },
    { month: "Apr", Collection: 42 }, { month: "May", Collection: 90 }, { month: "Jun", Collection: 45 }
  ],
  categoryShare: [
    { name: "Tuition", value: 68 }, { name: "Transport", value: 14 }, { name: "Activity", value: 10 }
  ]
};

export const mockAttendanceAnalytics = {
  metrics: { overallAttendance: "91.2%", presentRate: "75%", absentRate: "12%", lateArrivals: "8%" },
  monthlyTrend: [
    { month: "Jan", Students: 94, Staff: 91 }, { month: "Feb", Students: 89, Staff: 87 }, { month: "Mar", Students: 92, Staff: 89 }
  ],
  breakdown: [
    { name: "Present", value: 75, color: "#E59B33" }, { name: "Absent", value: 12, color: "#EF4444" }, { name: "Late", value: 8, color: "#F59E0B" }
  ]
};

// =========================================================
// 7. CONFIGURATION SYSTEM PARAMETERS & LOGS
// =========================================================
export const mockSchoolProfile = {
  name: "Lincoln Academy",
  email: "contact@lincolnacademy.edu",
  phone: "+1 (555) 019-2834",
  website: "www.lincolnacademy.edu",
  address: "123 Education Drive, Springfield, IL 628501",
  board: "CBSE",
  established: "1985"
};

export const mockAcademicYears = [
  { year: "2025-2026", duration: "2025/08/01 - 2026/06/30", status: "Current" }
];

export const mockPermissionModules = [
  { id: "mod-01", name: "Dashboard", admin: true, teacher: true, staff: true, parent: true },
  { id: "mod-02", name: "User Management", admin: true, teacher: false, staff: true, parent: false }
];

export const mockApprovalsData = {
  metrics: { approvedThisWeek: { count: 2, trend: "+12%" }, pendingReview: { count: 3, trend: "3 new" }, rejectedThisWeek: { count: 1, trend: "-5%" } },
  requests: []
};

export const mockAnnouncements = [];
export const mockNotifications = [];