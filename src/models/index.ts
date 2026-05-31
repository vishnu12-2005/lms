import mongoose, { Schema, Document, Model } from "mongoose";

// --- USER MODEL ---
export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: "student" | "instructor" | "admin";
  avatarUrl?: string;
  streak: number;
  xp: number;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["student", "instructor", "admin"], default: "student" },
  avatarUrl: { type: String },
  streak: { type: Number, default: 0 },
  xp: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// --- COURSE, MODULE & LESSON MODELS ---
export interface ILesson {
  id: string;
  title: string;
  description?: string;
  videoUrl?: string;
  resources?: string[];
  durationMinutes: number;
}

export interface IModule {
  id: string;
  title: string;
  lessons: ILesson[];
}

export interface ICourse extends Document {
  title: string;
  thumbnail?: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  category: string;
  modules: IModule[];
  createdAt: Date;
}

const LessonSchema = new Schema<ILesson>({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  videoUrl: { type: String },
  resources: [{ type: String }],
  durationMinutes: { type: Number, default: 0 }
});

const ModuleSchema = new Schema<IModule>({
  id: { type: String, required: true },
  title: { type: String, required: true },
  lessons: [LessonSchema]
});

const CourseSchema = new Schema<ICourse>({
  title: { type: String, required: true },
  thumbnail: { type: String },
  description: { type: String, required: true },
  level: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "beginner" },
  category: { type: String, required: true },
  modules: [ModuleSchema],
  createdAt: { type: Date, default: Date.now }
});

// --- ENROLLMENT MODEL ---
export interface IEnrollment extends Document {
  userId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  progressPercentage: number;
  completedLessons: string[];
  xpGained: number;
  createdAt: Date;
}

const EnrollmentSchema = new Schema<IEnrollment>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  progressPercentage: { type: Number, default: 0 },
  completedLessons: [{ type: String }],
  xpGained: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// --- QUIZ MODEL ---
export interface IQuizOption {
  text: string;
  isCorrect: boolean;
}

export interface IQuizQuestion {
  question: string;
  options: IQuizOption[];
  points: number;
}

export interface IQuiz extends Document {
  title: string;
  moduleId: string;
  courseId: mongoose.Types.ObjectId;
  questions: IQuizQuestion[];
  timeLimitSeconds: number;
  createdAt: Date;
}

const QuizOptionSchema = new Schema<IQuizOption>({
  text: { type: String, required: true },
  isCorrect: { type: Boolean, required: true }
});

const QuizQuestionSchema = new Schema<IQuizQuestion>({
  question: { type: String, required: true },
  options: [QuizOptionSchema],
  points: { type: Number, default: 10 }
});

const QuizSchema = new Schema<IQuiz>({
  title: { type: String, required: true },
  moduleId: { type: String, required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  questions: [QuizQuestionSchema],
  timeLimitSeconds: { type: Number, default: 600 },
  createdAt: { type: Date, default: Date.now }
});

// --- ASSIGNMENT MODEL ---
export interface IAssignment extends Document {
  title: string;
  description: string;
  courseId: mongoose.Types.ObjectId;
  moduleId: string;
  maxScore: number;
  dueDate: Date;
  createdAt: Date;
}

const AssignmentSchema = new Schema<IAssignment>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  moduleId: { type: String, required: true },
  maxScore: { type: Number, default: 100 },
  dueDate: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }
});

// --- CERTIFICATE MODEL ---
export interface ICertificate extends Document {
  certificateId: string;
  userId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  issuedAt: Date;
}

const CertificateSchema = new Schema<ICertificate>({
  certificateId: { type: String, required: true, unique: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  issuedAt: { type: Date, default: Date.now }
});

// --- CODING PROBLEM MODEL ---
export interface ICodingProblem extends Document {
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  timeLimit: number; // milliseconds
  memoryLimit: number; // kilobytes
  templates: {
    javascript?: string;
    python?: string;
    cpp?: string;
    java?: string;
  };
  testCases: Array<{
    input: string;
    output: string;
    isSecret?: boolean;
  }>;
  createdAt: Date;
}

const CodingProblemSchema = new Schema<ICodingProblem>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "easy" },
  category: { type: String, required: true },
  timeLimit: { type: Number, default: 2000 },
  memoryLimit: { type: Number, default: 25600 },
  templates: {
    javascript: { type: String },
    python: { type: String },
    cpp: { type: String },
    java: { type: String }
  },
  testCases: [
    {
      input: { type: String, required: true },
      output: { type: String, required: true },
      isSecret: { type: Boolean, default: false }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

// --- SUBMISSION MODEL ---
export interface ISubmission extends Document {
  userId: mongoose.Types.ObjectId;
  problemId: mongoose.Types.ObjectId;
  language: string;
  code: string;
  status: "accepted" | "wrong_answer" | "time_limit_exceeded" | "compile_error" | "runtime_error" | "pending";
  score: number;
  errorMessage?: string;
  createdAt: Date;
}

const SubmissionSchema = new Schema<ISubmission>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  problemId: { type: Schema.Types.ObjectId, ref: "CodingProblem", required: true },
  language: { type: String, required: true },
  code: { type: String, required: true },
  status: { type: String, enum: ["accepted", "wrong_answer", "time_limit_exceeded", "compile_error", "runtime_error", "pending"], default: "pending" },
  score: { type: Number, default: 0 },
  errorMessage: { type: String },
  createdAt: { type: Date, default: Date.now }
});

// --- AI CHAT MODEL ---
export interface IAIChatMessage {
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface IAIChat extends Document {
  userId: mongoose.Types.ObjectId;
  conversationType: "tutor" | "interview" | "review";
  messages: IAIChatMessage[];
  createdAt: Date;
}

const AIChatMessageSchema = new Schema<IAIChatMessage>({
  role: { type: String, enum: ["user", "model"], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const AIChatSchema = new Schema<IAIChat>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  conversationType: { type: String, enum: ["tutor", "interview", "review"], default: "tutor" },
  messages: [AIChatMessageSchema],
  createdAt: { type: Date, default: Date.now }
});

// --- BOOKMARK MODEL ---
export interface IBookmark extends Document {
  userId: mongoose.Types.ObjectId;
  targetId: string; // Course, coding problem, or resource ID
  targetType: "course" | "problem" | "resource";
  createdAt: Date;
}

const BookmarkSchema = new Schema<IBookmark>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  targetId: { type: String, required: true },
  targetType: { type: String, enum: ["course", "problem", "resource"], required: true },
  createdAt: { type: Date, default: Date.now }
});

// --- NOTIFICATION MODEL ---
export interface INotification extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  message: string;
  read: boolean;
  type: "achievement" | "grade" | "system" | "course";
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  type: { type: String, enum: ["achievement", "grade", "system", "course"], default: "system" },
  createdAt: { type: Date, default: Date.now }
});

// Helper function to prevent overwrite validation errors during Next.js Hot Reload
const getOrCompileModel = <T extends Document>(modelName: string, schema: Schema<T>): Model<T> => {
  return mongoose.models[modelName] as Model<T> || mongoose.model<T>(modelName, schema);
};

export const User = getOrCompileModel<IUser>("User", UserSchema);
export const Course = getOrCompileModel<ICourse>("Course", CourseSchema);
export const Enrollment = getOrCompileModel<IEnrollment>("Enrollment", EnrollmentSchema);
export const Quiz = getOrCompileModel<IQuiz>("Quiz", QuizSchema);
export const Assignment = getOrCompileModel<IAssignment>("Assignment", AssignmentSchema);
export const Certificate = getOrCompileModel<ICertificate>("Certificate", CertificateSchema);
export const CodingProblem = getOrCompileModel<ICodingProblem>("CodingProblem", CodingProblemSchema);
export const Submission = getOrCompileModel<ISubmission>("Submission", SubmissionSchema);
export const AIChat = getOrCompileModel<IAIChat>("AIChat", AIChatSchema);
export const Bookmark = getOrCompileModel<IBookmark>("Bookmark", BookmarkSchema);
export const Notification = getOrCompileModel<INotification>("Notification", NotificationSchema);
