/**
 * adminData.js — All static sample data for the admin dashboard.
 * Everything here is clearly demonstration data only.
 */

/* Dashboard stats */
export const dashboardStats = {
  totalStudents:       248,
  activeEnrollments:   183,
  activeProgrammes:    6,
  pendingApplications: 24,
};

/* Monthly registration & enrollment trend (last 6 months) */
export const monthlyTrend = [
  { month: "Jul", registrations: 18, enrollments: 14 },
  { month: "Aug", registrations: 32, enrollments: 26 },
  { month: "Sep", registrations: 28, enrollments: 22 },
  { month: "Oct", registrations: 45, enrollments: 38 },
  { month: "Nov", registrations: 38, enrollments: 31 },
  { month: "Dec", registrations: 51, enrollments: 44 },
];

/* Programme enrollment breakdown */
export const programmeEnrollment = [
  { name: "Web Dev",           value: 68, color: "#5541F8" },
  { name: "Data Science",      value: 45, color: "#22C55E" },
  { name: "Digital Marketing", value: 32, color: "#F59E0B" },
  { name: "UI/UX Design",      value: 29, color: "#EC4899" },
  { name: "Cloud Computing",   value: 24, color: "#06B6D4" },
  { name: "Python",            value: 18, color: "#7B6CF6" },
];

/* Recent activity feed */
export const recentActivity = [
  { id: 1, type: "registration", text: "Priya Verma registered as a new student",         time: "10 min ago" },
  { id: 2, type: "application",  text: "Rahul Sharma applied for Full Stack Web Dev",      time: "32 min ago" },
  { id: 3, type: "submission",   text: "Amit Kumar submitted Assignment 3 — React Basics", time: "1 hr ago"   },
  { id: 4, type: "certificate",  text: "Certificate issued to Sneha Nair (Data Science)",  time: "2 hr ago"   },
  { id: 5, type: "registration", text: "Arjun Nair registered as a new student",           time: "3 hr ago"   },
  { id: 6, type: "application",  text: "Riya Patel applied for Digital Marketing",         time: "5 hr ago"   },
];

/* Pending actions */
export const pendingActions = [
  { id: 1, type: "application", label: "Applications awaiting review",   count: 12 },
  { id: 2, type: "assignment",  label: "Assignments awaiting evaluation", count: 8  },
  { id: 3, type: "certificate", label: "Certificates awaiting approval",  count: 5  },
];

/* Applications */
export const applications = [
  { id: "APP001", studentName: "Rahul Sharma",   email: "rahul@example.com",  programme: "Full Stack Web Development", date: "2024-12-10", status: "Pending"      },
  { id: "APP002", studentName: "Priya Verma",    email: "priya@example.com",  programme: "Data Science and Analytics", date: "2024-12-09", status: "Under Review" },
  { id: "APP003", studentName: "Amit Kumar",     email: "amit@example.com",   programme: "Digital Marketing",          date: "2024-12-08", status: "Approved"     },
  { id: "APP004", studentName: "Sneha Nair",     email: "sneha@example.com",  programme: "UI/UX Design",               date: "2024-12-07", status: "Rejected"     },
  { id: "APP005", studentName: "Arjun Nair",     email: "arjun@example.com",  programme: "Full Stack Web Development", date: "2024-12-06", status: "Pending"      },
  { id: "APP006", studentName: "Riya Patel",     email: "riya@example.com",   programme: "Digital Marketing",          date: "2024-12-05", status: "Under Review" },
  { id: "APP007", studentName: "Karan Singh",    email: "karan@example.com",  programme: "Cloud Computing",            date: "2024-12-04", status: "Approved"     },
  { id: "APP008", studentName: "Meera Joshi",    email: "meera@example.com",  programme: "Python Programming",         date: "2024-12-03", status: "Pending"      },
  { id: "APP009", studentName: "Vivek Gupta",    email: "vivek@example.com",  programme: "Data Science and Analytics", date: "2024-12-02", status: "Approved"     },
  { id: "APP010", studentName: "Ananya Roy",     email: "ananya@example.com", programme: "UI/UX Design",               date: "2024-12-01", status: "Pending"      },
];

/* Batches */
export const batches = [
  { id: "BAT001", name: "WebDev - Batch 1",   programme: "Full Stack Web Development", mentor: "Suresh Kumar",  startDate: "2024-10-01", endDate: "2024-12-31", students: 18, status: "Active"    },
  { id: "BAT002", name: "DS - Batch 1",       programme: "Data Science and Analytics", mentor: "Priya Mehta",   startDate: "2024-10-15", endDate: "2025-01-15", students: 15, status: "Active"    },
  { id: "BAT003", name: "DM - Batch 2",       programme: "Digital Marketing",          mentor: "Rahul Joshi",   startDate: "2024-11-01", endDate: "2024-12-31", students: 12, status: "Active"    },
  { id: "BAT004", name: "WebDev - Batch 2",   programme: "Full Stack Web Development", mentor: "Suresh Kumar",  startDate: "2025-01-10", endDate: "2025-04-10", students: 0,  status: "Upcoming"  },
  { id: "BAT005", name: "WebDev - Batch 0",   programme: "Full Stack Web Development", mentor: "Anjali Singh",  startDate: "2024-07-01", endDate: "2024-09-30", students: 20, status: "Completed" },
];

/* Assignments */
export const assignments = [
  { id: "ASN001", title: "HTML & CSS Portfolio Page",    programme: "Full Stack Web Dev", batch: "WebDev - Batch 1", deadline: "2024-12-20", totalMarks: 50, submissions: 14, status: "Active"   },
  { id: "ASN002", title: "React Component Library",      programme: "Full Stack Web Dev", batch: "WebDev - Batch 1", deadline: "2024-12-28", totalMarks: 100,submissions: 8,  status: "Active"   },
  { id: "ASN003", title: "Exploratory Data Analysis",    programme: "Data Science",       batch: "DS - Batch 1",     deadline: "2024-12-22", totalMarks: 60, submissions: 10, status: "Active"   },
  { id: "ASN004", title: "SEO Audit Report",             programme: "Digital Marketing",  batch: "DM - Batch 2",     deadline: "2024-12-18", totalMarks: 40, submissions: 11, status: "Active"   },
  { id: "ASN005", title: "JavaScript Fundamentals Quiz", programme: "Full Stack Web Dev", batch: "WebDev - Batch 0", deadline: "2024-09-15", totalMarks: 50, submissions: 20, status: "Completed"},
];

/* Mentors */
export const mentors = [
  { id: "MNT001", name: "Suresh Kumar",  email: "suresh@growmore.in", expertise: "Full Stack Development", batches: ["WebDev - Batch 1","WebDev - Batch 2"], students: 18, status: "Active" },
  { id: "MNT002", name: "Priya Mehta",   email: "priya@growmore.in",  expertise: "Data Science & ML",       batches: ["DS - Batch 1"],                        students: 15, status: "Active" },
  { id: "MNT003", name: "Rahul Joshi",   email: "rahul@growmore.in",  expertise: "Digital Marketing",       batches: ["DM - Batch 2"],                        students: 12, status: "Active" },
  { id: "MNT004", name: "Anjali Singh",  email: "anjali@growmore.in", expertise: "UI/UX Design",            batches: [],                                      students: 0,  status: "Active" },
  { id: "MNT005", name: "Vikram Rao",    email: "vikram@growmore.in", expertise: "Cloud Computing",         batches: [],                                      students: 0,  status: "Active" },
];

/* Payments */
export const payments = [
  { id: "TXN001", studentName: "Rahul Sharma",   programme: "Full Stack Web Dev",  amount: "₹8,000",  date: "2024-10-05", status: "Successful" },
  { id: "TXN002", studentName: "Priya Verma",    programme: "Data Science",        amount: "₹9,000",  date: "2024-10-12", status: "Successful" },
  { id: "TXN003", studentName: "Amit Kumar",     programme: "Digital Marketing",   amount: "₹6,000",  date: "2024-11-01", status: "Successful" },
  { id: "TXN004", studentName: "Sneha Nair",     programme: "UI/UX Design",        amount: "₹7,000",  date: "2024-11-14", status: "Pending"    },
  { id: "TXN005", studentName: "Karan Singh",    programme: "Cloud Computing",     amount: "₹7,500",  date: "2024-11-20", status: "Failed"     },
  { id: "TXN006", studentName: "Meera Joshi",    programme: "Python Programming",  amount: "₹4,500",  date: "2024-12-01", status: "Successful" },
  { id: "TXN007", studentName: "Vivek Gupta",    programme: "Data Science",        amount: "₹9,000",  date: "2024-12-05", status: "Refunded"   },
  { id: "TXN008", studentName: "Arjun Nair",     programme: "Full Stack Web Dev",  amount: "₹8,000",  date: "2024-12-10", status: "Successful" },
];

/* Certificates */
export const certificates = [
  { id: "CERT-001", certId: "GM-2024-WD-001", studentName: "Rahul Sharma",  programme: "Full Stack Web Dev", issueDate: "2024-11-30", completionStatus: "Completed", approvalStatus: "Approved"  },
  { id: "CERT-002", certId: "GM-2024-DS-002", studentName: "Priya Verma",   programme: "Data Science",       issueDate: "2024-11-30", completionStatus: "Completed", approvalStatus: "Approved"  },
  { id: "CERT-003", certId: "GM-2024-DM-003", studentName: "Amit Kumar",    programme: "Digital Marketing",  issueDate: null,         completionStatus: "In Progress",approvalStatus: "Pending"  },
  { id: "CERT-004", certId: "GM-2024-UX-004", studentName: "Sneha Nair",    programme: "UI/UX Design",       issueDate: null,         completionStatus: "In Progress",approvalStatus: "Pending"  },
  { id: "CERT-005", certId: "GM-2024-WD-005", studentName: "Anjali Singh",  programme: "Full Stack Web Dev", issueDate: "2024-10-15", completionStatus: "Completed", approvalStatus: "Approved"  },
];
