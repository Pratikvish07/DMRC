export type AuthPayload = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type LoginResponse = {
  token: string;
  refreshToken: string;
  expiresAt: string;
  student: StudentProfile;
};

export type StudentProfile = {
  id: string;
  name: string;
  enrollmentNumber: string;
  batchName: string;
  courseName: string;
  trainerName: string;
  centerName: string;
  mobileNumber: string;
  email: string;
  address: string;
  avatarUrl?: string;
};

export type DashboardStats = {
  totalModules: number;
  completedModules: number;
  pendingModules: number;
  attendancePercentage: number;
  averageScore: number;
  certificatesEarned: number;
};

export type SessionInfo = {
  sessionId: string;
  date: string;
  time: string;
  moduleName: string;
  trainerName: string;
  meetingLink: string;
};

export type ModuleCard = {
  id: string;
  name: string;
  description: string;
  duration: string;
  lessonsCount: number;
  progress: number;
  status: 'In Progress' | 'Completed' | 'Not Started';
};

export type AssessmentItem = {
  id: string;
  name: string;
  questions: number;
  totalMarks: number;
  passingMarks: number;
  status: 'Pending' | 'Completed' | 'Locked';
};

export type AttendanceRecord = {
  id: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'Present' | 'Absent' | 'Late';
  remarks?: string;
};

export type CertificateItem = {
  id: string;
  name: string;
  courseName: string;
  issueDate: string;
  certificateNumber: string;
  status: 'Verified' | 'Pending';
};

export type ForumPost = {
  id: string;
  topic: string;
  description: string;
  replies: number;
  likes: number;
  postedBy: string;
  postedDate: string;
};

export type FeedbackItem = {
  id: string;
  type: string;
  subject: string;
  description: string;
  rating: number;
  attachment?: string;
  submittedAt: string;
};
