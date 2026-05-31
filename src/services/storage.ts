// Nexora Local Storage Account-Based Mock Database Service
"use client";

export interface EnrolledCourse {
  id: string;
  title: string;
  thumbnail: string;
  level: string;
  category: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
  xpGained: number;
}

export interface UserCertificate {
  id: string;
  courseTitle: string;
  issuedAt: string;
  qrPlaceholder: string;
}

export interface NexoraUser {
  name: string;
  email: string;
  password?: string;
  role: "student" | "instructor";
  streak: number;
  solved: number;
  xp: number;
  onboarded: boolean;
  domain: string;
  goal: string;
  enrolledCourses: EnrolledCourse[];
  certificates: UserCertificate[];
  solvedStats?: {
    easy: number;
    medium: number;
    hard: number;
  };
  submissions?: Array<{
    assignmentId: string;
    courseId: string;
    fileUrl: string;
    submittedAt: string;
  }>;
}

const DEFAULT_COURSES: EnrolledCourse[] = [
  {
    id: "course-1",
    title: "Full-Stack AI Application Development",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
    level: "advanced",
    category: "AI Engineering",
    progress: 73,
    completedLessons: 12,
    totalLessons: 16,
    xpGained: 1200
  },
  {
    id: "course-2",
    title: "Data Structures & Algorithms Masterclass",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60",
    level: "intermediate",
    category: "Computer Science",
    progress: 45,
    completedLessons: 9,
    totalLessons: 20,
    xpGained: 650
  }
];

const DEFAULT_CERTIFICATES: UserCertificate[] = [
  {
    id: "CERT-NX-8247",
    courseTitle: "Advanced Next.js App Router Architecture",
    issuedAt: "May 12, 2026",
    qrPlaceholder: "QR_VERIFY_NX8247"
  }
];

// Initialize DB with premium seeds if not present
export function initDatabase() {
  if (typeof window === "undefined") return;

  const existingUsers = localStorage.getItem("nexora_db_users");
  if (!existingUsers) {
    const defaultUsers: Record<string, NexoraUser> = {
      "student@nexora.ai": {
        name: "Alex Dev",
        email: "student@nexora.ai",
        password: "password123",
        role: "student",
        streak: 8,
        solved: 124,
        xp: 5300,
        onboarded: true,
        domain: "fullstack",
        goal: "Master Full-Stack Engineering with AI",
        enrolledCourses: DEFAULT_COURSES,
        certificates: DEFAULT_CERTIFICATES,
        solvedStats: { easy: 64, medium: 48, hard: 12 }
      },
      "instructor@nexora.ai": {
        name: "Dr. Sarah Sora",
        email: "instructor@nexora.ai",
        password: "password123",
        role: "instructor",
        streak: 12,
        solved: 0,
        xp: 0,
        onboarded: true,
        domain: "AI Engineering",
        goal: "Empower students via AI syllabus automation",
        enrolledCourses: [],
        certificates: [],
        solvedStats: { easy: 0, medium: 0, hard: 0 }
      }
    };
    localStorage.setItem("nexora_db_users", JSON.stringify(defaultUsers));
  }
}

// Get all users in mock DB
export function getRegisteredUsers(): Record<string, NexoraUser> {
  if (typeof window === "undefined") return {};
  initDatabase();
  const raw = localStorage.getItem("nexora_db_users");
  return raw ? JSON.parse(raw) : {};
}

// Save all users in mock DB
export function saveRegisteredUsers(users: Record<string, NexoraUser>) {
  if (typeof window === "undefined") return;
  localStorage.setItem("nexora_db_users", JSON.stringify(users));
}

// Authenticate a user
export function authenticateUser(email: string, password?: string): NexoraUser | null {
  const users = getRegisteredUsers();
  const normalizedEmail = email.toLowerCase().trim();
  const user = users[normalizedEmail];
  
  if (user) {
    // If password matches or if it's social login / password check bypassed for debug
    if (!password || user.password === password) {
      return user;
    }
  }
  return null;
}

// Register a new user
export function registerUser(name: string, email: string, password?: string, role: "student" | "instructor" = "student"): NexoraUser | null {
  const users = getRegisteredUsers();
  const normalizedEmail = email.toLowerCase().trim();

  if (users[normalizedEmail]) {
    // User already exists
    return null;
  }

  const newUser: NexoraUser = {
    name: name.trim() || "Developer Student",
    email: normalizedEmail,
    password: password || "password123",
    role: role,
    streak: 1,
    solved: 0,
    xp: 100,
    onboarded: false,
    domain: role === "student" ? "fullstack" : "AI Engineering",
    goal: "",
    enrolledCourses: [],
    certificates: [],
    solvedStats: { easy: 0, medium: 0, hard: 0 }
  };

  users[normalizedEmail] = newUser;
  saveRegisteredUsers(users);
  return newUser;
}

// Get current active session
export function getCurrentSession(): NexoraUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("nexora_user");
  if (!raw) return null;
  try {
    const session = JSON.parse(raw);
    // Sync with the main database to get the latest data
    const users = getRegisteredUsers();
    const synced = users[session.email.toLowerCase().trim()];
    if (synced) {
      localStorage.setItem("nexora_user", JSON.stringify(synced));
      return synced;
    }
    return session;
  } catch (e) {
    return null;
  }
}

// Update a user in the mock DB and active session
export function updateSessionUser(updatedUser: NexoraUser) {
  if (typeof window === "undefined") return;
  const users = getRegisteredUsers();
  const emailKey = updatedUser.email.toLowerCase().trim();
  
  users[emailKey] = updatedUser;
  saveRegisteredUsers(users);
  localStorage.setItem("nexora_user", JSON.stringify(updatedUser));
}
