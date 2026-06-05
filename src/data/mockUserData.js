export const mockStudents = [
  { id: "STU-24001", name: "Alex Johnson", email: "alex.j@example.com", grade: "Grade 5-A", guardian: "Michael Johnson (Father)", status: "Active", joined: "Oct 24, 2023" },
  { id: "STU-24002", name: "Sarah Williams", email: "sarah.w@example.com", grade: "Grade 6-B", guardian: "Emma Williams (Mother)", status: "Inactive", joined: "Oct 22, 2023" },
  { id: "STU-24003", name: "David Chen", email: "david.c@example.com", grade: "Grade 4-A", guardian: "Robert Chen (Father)", status: "Active", joined: "Oct 18, 2023" },
  { id: "STU-24004", name: "Maya Patel", email: "maya.p@example.com", grade: "Grade 7-C", guardian: "Sanjay Patel (Father)", status: "Active", joined: "Oct 15, 2023" },
  { id: "STU-24005", name: "Lucas Silva", email: "lucas.s@example.com", grade: "Grade 5-A", guardian: "Maria Silva (Mother)", status: "Active", joined: "Oct 10, 2023" },
  { id: "STU-24006", name: "Amina Okafor", email: "amina.o@example.com", grade: "Grade 6-A", guardian: "Chinedu Okafor (Father)", status: "Active", joined: "Oct 08, 2023" },
  { id: "STU-24007", name: "Omar Hassan", email: "omar.h@example.com", grade: "Grade 4-B", guardian: "Layla Hassan (Mother)", status: "Active", joined: "Oct 06, 2023" },
  { id: "STU-24008", name: "Yuki Tanaka", email: "yuki.t@example.com", grade: "Grade 7-A", guardian: "Ken Tanaka (Father)", status: "Inactive", joined: "Oct 04, 2023" },
  { id: "STU-24009", name: "Noah Fischer", email: "noah.f@example.com", grade: "Grade 5-B", guardian: "Hannah Fischer (Mother)", status: "Active", joined: "Oct 02, 2023" }
];

export const mockStaff = [
  { id: "EMP-1001", name: "James Anderson", email: "j.anderson@school.edu", role: "Senior Teacher", subjects: "Algebra, Geometry", status: "Active", joined: "Aug 15, 2018" },
  { id: "EMP-1002", name: "Priya Sharma", email: "p.sharma@school.edu", role: "Head of Department", subjects: "Physics, Chemistry", status: "Active", joined: "Aug 20, 2021" },
  { id: "EMP-1003", name: "Robert Hughes", email: "r.hughes@school.edu", role: "Teacher", subjects: "Literature, Writing", status: "Active", joined: "Jul 01, 2015" },
  { id: "EMP-1004", name: "Elena Rodriguez", email: "e.rodriguez@school.edu", role: "Teacher", subjects: "History, Civics", status: "On Leave", joined: "Sep 10, 2022" },
  { id: "EMP-1005", name: "Marcus Adebayo", email: "m.adebayo@school.edu", role: "Coach", subjects: "PE, Sports", status: "Active", joined: "Jan 12, 2019" },
  { id: "EMP-1006", name: "Lin Wei", email: "l.wei@school.edu", role: "School Secretary", subjects: "Staff Operations", status: "Active", joined: "Aug 22, 2020" },
  { id: "EMP-1007", name: "Martha Jones", email: "m.jones@school.edu", role: "IT Manager", subjects: "Technical Infrastructure", status: "Active", joined: "Sep 01, 2010" },
  { id: "EMP-1008", name: "Tariq Al-Fayed", email: "t.alfayed@school.edu", role: "School Counselor", subjects: "Student Support", status: "Active", joined: "Aug 25, 2023" }
];

export const mockParents = [
  { id: "PAR-3001", name: "Michael Johnson", email: "michael.j@example.com", phone: "+1 (555) 234-5678", children: "Alex Johnson (Gr 5)", status: "Active", joined: "Oct 24, 2023" },
  { id: "PAR-3002", name: "Emma Williams", email: "emma.w@example.com", phone: "+1 (555) 987-6543", children: "Sarah Williams (Gr 6)", status: "Inactive", joined: "Oct 22, 2023" },
  { id: "PAR-3003", name: "Robert Chen", email: "robert.c@example.com", phone: "+1 (555) 345-6789", children: "David Chen (Gr 4)", status: "Active", joined: "Oct 18, 2023" },
  { id: "PAR-3004", name: "Sanjay Patel", email: "sanjay.p@example.com", phone: "+1 (555) 876-5432", children: "Maya Patel (Gr 7)", status: "Active", joined: "Oct 15, 2023" },
  { id: "PAR-3005", name: "Daniel Cruz", email: "daniel.c@example.com", phone: "+1 (555) 789-0123", children: "Isabella Cruz (Gr 7), Mateo Cruz (Gr 5)", status: "Active", joined: "Sep 29, 2023" }
];

export const mockClasses = [
  { id: "CLS-01", grade: "Grade 5", section: "Section A", room: "Room 101", studentsCount: 32, teacher: "Sarah Connor", schedule: "Mon - Fri 8:00-15:00" },
  { id: "CLS-02", grade: "Grade 7", section: "Section C", room: "Room 101", studentsCount: 32, teacher: "James Porter", schedule: "Mon - Fri 8:00-15:00" },
  { id: "CLS-03", grade: "Grade 3", section: "Section A", room: "Room 101", studentsCount: 32, teacher: "David Kim", schedule: "Mon - Fri 8:00-15:00" },
  { id: "CLS-04", grade: "Grade 6", section: "Section B", room: "Room 205", studentsCount: 28, teacher: "Robert Chen", schedule: "Mon - Fri 8:00-15:30" },
  { id: "CLS-05", grade: "Grade 5", section: "Section B", room: "Room 205", studentsCount: 28, teacher: "Lisa Park", schedule: "Mon - Fri 8:00-15:30" },
  { id: "CLS-06", grade: "Grade 4", section: "Section A", room: "Room 103", studentsCount: 30, teacher: "Maria Santos", schedule: "Mon - Fri 8:00-14:30" },
  { id: "CLS-07", grade: "Grade 8", section: "Section A", room: "Room 103", studentsCount: 30, teacher: "Alice Johnson", schedule: "Mon - Fri 8:00-14:30" }
];

export const mockSubjects = [
  { code: "MATH101", name: "Mathematics", teacher: "Sarah Connor", hoursPerWeek: "5h", grade: "Grade 5" },
  { code: "SCI101", name: "Science", teacher: "Robert Chen", hoursPerWeek: "5h", grade: "Grade 3" },
  { code: "ENG101", name: "English", teacher: "Maria Santos", hoursPerWeek: "5h", grade: "Grade 7" },
  { code: "HIS101", name: "History", teacher: "James Porter", hoursPerWeek: "5h", grade: "Grade 4" },
  { code: "ART101", name: "Arts", teacher: "Lisa Park", hoursPerWeek: "5h", grade: "Grade 8" },
  { code: "PE101", name: "Physical Education", teacher: "David Kim", hoursPerWeek: "5h", grade: "Grade 6" }
];

export const mockTimetable = [
  {
    time: "08:00 AM - 09:00 AM",
    monday: { subject: "Mathematics", teacher: "Mr. Anderson", room: "Room 101" },
    tuesday: { subject: "Physics", teacher: "Dr. Banner", room: "Lab 3" },
    wednesday: { subject: "English Lit.", teacher: "Mrs. Smith", room: "Room 205" },
    thursday: { subject: "World History", teacher: "Mr. Jones", room: "Room 110" },
    friday: { subject: "Mathematics", teacher: "Mr. Anderson", room: "Room 101" }
  },
  {
    time: "09:00 AM - 10:00 AM",
    monday: { subject: "English Lit.", teacher: "Mrs. Smith", room: "Room 205" },
    tuesday: { subject: "Physics", teacher: "Dr. Banner", room: "Lab 3" },
    wednesday: { subject: "Biology", teacher: "Dr. Stark", room: "Lab 1" },
    thursday: { subject: "Mathematics", teacher: "Mr. Anderson", room: "Room 101" },
    friday: { subject: "Geography", teacher: "Mr. Jones", room: "Room 110", overlap: true }
  },
  {
    time: "10:00 AM - 10:30 AM",
    isBreak: true,
    label: "LUNCH BREAK"
  },
  {
    time: "10:30 AM - 11:30 AM",
    monday: { subject: "Chemistry", teacher: "Dr. Pym", room: "Lab 2" },
    tuesday: { subject: "World History", teacher: "Mr. Jones", room: "Room 110" },
    wednesday: { subject: "Chemistry", teacher: "Dr. Pym", room: "Lab 2" },
    thursday: { subject: "English Lit.", teacher: "Mrs. Smith", room: "Room 205" },
    friday: { subject: "Physics", teacher: "Dr. Banner", room: "Lab 3" }
  }
];

export const mockExams = [
  { id: "EX-01", title: "English Writing Assessment", type: "Completed", details: "April 16 2026 • Grade 6 • English", metric: "4/6 Passed" },
  { id: "EX-02", title: "Unit Test Mathematics", type: "Completed", details: "April 18 2026 • Grade 5 • Mathematics", metric: "3/8 Passed" },
  { id: "EX-03", title: "Mid Term Examination", type: "Scheduled", details: "April 20-25 2026 • Grade 5-8 • All Subjects", metric: "8/8 Modules" },
  { id: "EX-04", title: "Science Lab Practical", type: "Upcoming", details: "Apr 22 2026 • Grade 7-8 • Science", metric: "Pending" },
  { id: "EX-05", title: "Final Exam Term 1 Planning", type: "Upcoming", details: "May 5-15 2026 • Grade 3-8 • All Subjects", metric: "In Planning" }
];

export const mockStudentAttendance = [
  { id: "ADM001", name: "Liam Smith", class: "Grade 5-A", status: "Present", remarks: "" },
  { id: "ADM002", name: "Noah Johnson", class: "Grade 4-A", status: "Present", remarks: "" },
  { id: "ADM003", name: "Emily Brown", class: "Grade 6-B", status: "Absent", remarks: "Sick leave" },
  { id: "ADM004", name: "Olivia Williams", class: "Grade 4-A", status: "Late", remarks: "15 min late" },
  { id: "ADM005", name: "Ethan Jones", class: "Grade 5-A", status: "Present", remarks: "" },
  { id: "ADM006", name: "Ava Davis", class: "Grade 6-A", status: "Present", remarks: "Family event" },
  { id: "ADM007", name: "Mason Garcia", class: "Grade 4-B", status: "Present", remarks: "" },
  { id: "ADM008", name: "Sophia Martinez", class: "Grade 7-A", status: "Present", remarks: "" },
  { id: "ADM009", name: "James Hernandez", class: "Grade 5-B", status: "Present", remarks: "" }
];

export const mockStaffAttendance = [
  { id: "EMP-1001", name: "James Anderson", department: "Mathematics", role: "Senior Teacher", status: "Present", remarks: "" },
  { id: "EMP-1002", name: "Priya Sharma", department: "Science", role: "Head of department", status: "Present", remarks: "" },
  { id: "EMP-1003", name: "Robert Hughes", department: "English", role: "Teacher", status: "Absent", remarks: "" },
  { id: "EMP-1004", name: "Elena Rodriguez", department: "History", role: "Teacher", status: "Late", remarks: "" },
  { id: "EMP-1005", name: "Marcus Adebayo", department: "Physical education", role: "Coach", status: "Present", remarks: "" },
  { id: "EMP-1006", name: "Lisa Park", department: "Arts", role: "Senior teacher", status: "Present", remarks: "" },
  { id: "EMP-1007", name: "Lin Wei", department: "Administration", role: "School secretary", status: "Present", remarks: "" },
  { id: "EMP-1008", name: "Martha Jones", department: "IT", role: "IT manager", status: "Present", remarks: "" }
];

// Append these data modules to the bottom of src/data/mockUserData.js

export const mockFeeCategories = [
  { name: "Tuition Fee", grade: "Grade 3-5", amount: "$5,200", period: "Annual" },
  { name: "Activity Fee", grade: "Grade 3-8", amount: "$800", period: "Annual" },
  { name: "Transport Fee", grade: "Grade 3-8", amount: "$1,200", period: "Annual" },
  { name: "Library Fee", grade: "Grade 3-8", amount: "$400", period: "Annual" },
  { name: "Lab Fee", grade: "Grade 6-8", amount: "$600", period: "Annual" },
  { name: "Sports Fee", grade: "Grade 3-8", amount: "$350", period: "Quarterly" }
];

export const mockFeePayments = [
  { student: "Liam smith", id: "STD-10231", grade: "Grade 5-A", type: "Tuition", receipt: "REC-8821", amount: "$2,500", date: "15 Oct 2024", status: "Paid", method: "Online" },
  { student: "John Smith", id: "STD-10245", grade: "Grade 6-B", type: "Transport", receipt: "-", amount: "$450", date: "-", status: "Pending", method: "-" },
  { student: "Michael Chang", id: "STD-10258", grade: "Grade 4-C", type: "Exam", receipt: "-", amount: "$150", date: "-", status: "Overdue", method: "-" },
  { student: "Sophia Patel", id: "STD-10262", grade: "Grade 7-C", type: "Tuition", receipt: "REC-8841", amount: "$2,200", date: "07 Oct 2024", status: "Paid", method: "Online" },
  { student: "Sophia martinez", id: "STD-10262", grade: "Grade 5-A", type: "Library", receipt: "REC-8841", amount: "$2,200", date: "07 Oct 2024", status: "Paid", method: "Cash" },
  { student: "Ethan jones", id: "STD-10262", grade: "Grade 6-A", type: "Tuition", receipt: "-", amount: "$2,200", date: "-", status: "Overdue", method: "-" }
];

export const mockPendingDues = [
  { student: "John Smith", id: "STD-10245", grade: "Grade 6-B", type: "Transport", amount: "$6,200", overdueDays: "-", date: "2026-04-15", status: "Pending" },
  { student: "Michael Chang", id: "STD-10258", grade: "Grade 4-C", type: "Exam", amount: "$5,400", overdueDays: "44D", date: "2026-03-15", status: "Overdue" },
  { student: "Ethan jones", id: "STD-10262", grade: "Grade 6-A", type: "Tuition", amount: "$5,800", overdueDays: "38D", date: "2026-03-15", status: "Overdue" },
  { student: "Omar Hassan", id: "STD-10274", grade: "Grade 12-B", type: "Lab Fee", amount: "$1,200", overdueDays: "32D", date: "2026-04-20", status: "Pending" }
];

// Append these data modules to the bottom of src/data/mockUserData.js

export const mockAnnouncements = [
  {
    id: "ANN-01",
    title: "Annual sports Day 2026",
    priority: "High",
    status: "Published",
    content: "We are excited to announce our annual sports day on April 25th, All students are encouraged to participate in atleast one event. Practice Sessions start from Monday.",
    target: "Everyone",
    meta: "2026-04-10 By principal Johnson",
    expiry: "Expires 2026-04-25"
  },
  {
    id: "ANN-02",
    title: "Parent teacher conference schedule",
    priority: "Medium",
    status: "Published",
    content: "The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.",
    target: "Parent, Staff",
    meta: "2026-04-08 By Admin office",
    expiry: ""
  },
  {
    id: "ANN-03",
    title: "Library Book Return Reminder",
    priority: "Low",
    status: "Published",
    content: "The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.",
    target: "& Student",
    meta: "2026-04-08 By Library staff",
    expiry: ""
  },
  {
    id: "ANN-04",
    title: "Science Fair Registration open",
    priority: "Medium",
    status: "Published",
    content: "The parent teacher conference is scheduled for April 20th.. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.",
    target: "Student",
    meta: "2026-04-08 By Science department",
    expiry: ""
  }
];

export const mockNotifications = [
  {
    timeframe: "Today",
    alerts: [
      { id: "NT-01", title: "New Admission Request", desc: "A new admission request has been submitted for Grade 5", time: "08.30AM", type: "admission" },
      { id: "NT-02", title: "Fee payment overdue", desc: "12 students have overdue fee payments", time: "07.15AM", type: "fee" },
      { id: "NT-03", title: "Attendance Alert", desc: "Attendance below 75% for 5 students this week.", time: "09.00AM", type: "attendance" }
    ]
  },
  {
    timeframe: "Yesterday",
    alerts: [
      { id: "NT-04", title: "System update", desc: "A new admission request has been submitted for Grade 5", time: "08.30AM", type: "system" },
      { id: "NT-05", title: "New exam schedule posted", desc: "12 students have overdue fee payments", time: "07.15AM", type: "exam" },
      { id: "NT-06", title: "Grade 5A Attendance marked", desc: "Attendance below 75% for 5 students this week.", time: "09.00AM", type: "attendance" }
    ]
  },
  {
    timeframe: "Earlier",
    alerts: [
      { id: "NT-07", title: "Approval Request", desc: "Sarah connor submitted a leave request", time: "08.30AM", type: "approval" }
    ]
  }
];

// Append these analytical data structures to the bottom of src/data/mockUserData.js

export const mockAcademicPerformance = {
  metrics: { overallAverage: "81.2%", passRate: "92.6%", topScore: "Olivia W. (96.4%)", riskStudents: 14 },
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
    { grade: "Grade 6", Pass: 88, Fail: 12 },
    { grade: "Grade 7", Pass: 85, Fail: 15 },
    { grade: "Grade 8", Pass: 92, Fail: 8 }
  ]
};

export const mockFinancialAnalytics = {
  metrics: { totalCollected: "$525k", pendingDues: "$48k", overdueAmount: "$25k", pendingCount: 24, overdueCount: 12 },
  monthlyCollection: [
    { month: "Jan", Collection: 40 },
    { month: "Feb", Collection: 66 },
    { month: "Mar", Collection: 58 },
    { month: "Apr", Collection: 42 },
    { month: "May", Collection: 90 },
    { month: "Jun", Collection: 45 },
    { month: "July", Collection: 63 },
    { month: "Aug", Collection: 55 },
    { month: "Sep", Collection: 86 },
    { month: "Oct", Collection: 65 },
    { month: "Nov", Collection: 65 },
    { month: "Dec", Collection: 78 }
  ],
  categoryShare: [
    { name: "Tuition", value: 68 },
    { name: "Transport", value: 14 },
    { name: "Activity", value: 10 },
    { name: "Library", value: 5 },
    { name: "Other", value: 3 }
  ]
};

export const mockAttendanceAnalytics = {
  metrics: { overallAttendance: "91.2%", presentRate: "75%", absentRate: "12%", lateArrivals: "8%" },
  monthlyTrend: [
    { month: "Aug", Students: 90, Staff: 88 },
    { month: "Sep", Students: 87, Staff: 85 },
    { month: "Oct", Students: 93, Staff: 90 },
    { month: "Nov", Students: 86, Staff: 82 },
    { month: "Dec", Students: 78, Staff: 76 },
    { month: "Jan", Students: 94, Staff: 91 },
    { month: "Feb", Students: 89, Staff: 87 },
    { month: "Mar", Students: 92, Staff: 89 },
    { month: "Apr", Students: 88, Staff: 85 }
  ],
  breakdown: [
    { name: "Present", value: 75, color: "#E59B33" },
    { name: "Absent", value: 12, color: "#EF4444" },
    { name: "Late", value: 8, color: "#F59E0B" },
    { name: "Excuse", value: 5, color: "#6366F1" }
  ]
};
// Append these data modules to the bottom of src/data/mockUserData.js

export const mockDocumentMetrics = {
  totalDocs: 12,
  certificates: 3,
  studentRecords: 9,
  otherFiles: 4
};

export const mockAllDocuments = [
  { id: "DOC-01", title: "Enrollment Certificate - Liam Smith", user: "Liam smith", date: "2026-03-01", size: "245KB", author: "Admin Office", category: "records", type: "Certificates" },
  { id: "DOC-02", title: "Grade 6 Report Card - Emily Brown", user: "Emily Brown", date: "2026-02-28", size: "180KB", author: "Robert Chen", category: "records", type: "Report Card" },
  { id: "DOC-03", title: "Student ID - Noah Johnson", user: "Noah Johnson", date: "2026-04-01", size: "95KB", author: "Admin Office", category: "records", type: "ID Card" },
  { id: "DOC-04", title: "Merit Certificate - Emily Brown", user: "Emily Brown", date: "2026-03-15", size: "210KB", author: "Principal", category: "certificates", type: "Certificates" },
  { id: "DOC-05", title: "Attendance Certificate Noah Johnson", user: "Noah Johnson", date: "2026-03-20", size: "195KB", author: "Admin Office", category: "certificates", type: "Certificates" },
  { id: "DOC-06", title: "Grade 5 Report Card - Ethan Jones", user: "Ethan Jones", date: "2026-03-10", size: "175KB", author: "Sarah Connor", category: "records", type: "Report Card" },
  { id: "DOC-07", title: "School Calendar 2026", user: "All Students", date: "2026-01-10", size: "520KB", author: "Principal", category: "other", type: "Other" },
  { id: "DOC-08", title: "Staff Handbook 2026", user: "All Staff", date: "2026-01-05", size: "1.2MB", author: "HR Department", category: "other", type: "Other" }
];

export const mockCertificateCards = [
  { id: "CERT-01", title: "Merit Certificate", student: "Emily Brown", date: "2026-03-15", badge: "Merit" },
  { id: "CERT-02", title: "Completion Certificate", student: "Liam Smith", date: "2026-03-15", badge: "Completion" },
  { id: "CERT-03", title: "Attendance Certificate", student: "Noah Johnson", date: "2026-03-15", badge: "Attendance" }
];

// Append these data modules to the bottom of src/data/mockUserData.js

export const mockSchoolProfile = {
  name: "Lincoin Academy",
  email: "contact@lincoinacademy.edu",
  phone: "+1 (555) 019-2834",
  website: "www.lincoinacademy.edu",
  address: "123 Education Drive, Springfield, IL 628501",
  board: "CBSE",
  established: "1985"
};

export const mockAcademicYears = [
  { year: "2025-2026", duration: "2025/08/01 - 2026/06/30", status: "Current" },
  { year: "2024-2025", duration: "2024/08/01 - 2025/06/30", status: "Past" },
  { year: "2023-2024", duration: "2023/08/01 - 2024/06/30", status: "Past" }
];

export const mockPermissionModules = [
  { id: "mod-01", name: "Dashboard", admin: true, teacher: true, staff: true, parent: true },
  { id: "mod-02", name: "User Management", admin: true, teacher: false, staff: true, parent: false },
  { id: "mod-03", name: "Academic", admin: true, teacher: true, staff: false, parent: false },
  { id: "mod-04", name: "Attendance", admin: true, teacher: true, staff: true, parent: true },
  { id: "mod-05", name: "Fees", admin: true, teacher: false, staff: true, parent: true },
  { id: "mod-06", name: "Reports", admin: true, teacher: true, staff: false, parent: false },
  { id: "mod-07", name: "Documents", admin: true, teacher: true, staff: true, parent: true },
  { id: "mod-08", name: "Settings", admin: true, teacher: false, staff: false, parent: false }
];

// Append this data module to the bottom of src/data/mockUserData.js

export const mockApprovalsData = {
  metrics: {
    approvedThisWeek: { count: 2, trend: "+12% vs last week" },
    pendingReview: { count: 3, trend: "3 new today" },
    rejectedThisWeek: { count: 1, trend: "-5% vs last week" }
  },
  requests: [
    { id: "APP-01", requester: "Sarah Connor", role: "Teacher", type: "Leave Request", date: "2026-04-10", status: "Pending", details: "Medical Leave request for 3 days" },
    { id: "APP-02", requester: "Sarah Connor", role: "Teacher", type: "Leave Request", date: "2026-04-10", status: "Pending", details: "Medical Leave request for 3 days" },
    { id: "APP-03", requester: "Sarah Connor", role: "Teacher", type: "Leave Request", date: "2026-04-10", status: "Pending", details: "Medical Leave request for 3 days" },
    { id: "APP-04", requester: "Sarah Connor", role: "Teacher", type: "Leave Request", date: "2026-04-10", status: "Approved", details: "Medical Leave request for 3 days" },
    { id: "APP-05", requester: "Sarah Connor", role: "Teacher", type: "Leave Request", date: "2026-04-10", status: "Approved", details: "Medical Leave request for 3 days" },
    { id: "APP-06", requester: "Sarah Connor", role: "Teacher", type: "Leave Request", date: "2026-04-10", status: "Rejected", details: "Medical Leave request for 3 days" }
  ]
};