import { 
  type User, type InsertUser,
  type Job, type InsertJob,
  type Application, type InsertApplication
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;

  // Job operations
  getJobs(): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, job: Partial<InsertJob>): Promise<Job | undefined>;
  deleteJob(id: string): Promise<boolean>;

  // Application operations
  getApplications(userId?: string): Promise<Application[]>;
  getApplication(id: string): Promise<Application | undefined>;
  getApplicationByUserAndJob(userId: string, jobId: string): Promise<Application | undefined>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplicationStatus(id: string, status: string): Promise<Application | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private jobs: Map<string, Job>;
  private applications: Map<string, Application>;

  constructor() {
    this.users = new Map();
    this.jobs = new Map();
    this.applications = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed default user
    const defaultUser: User = {
      id: "user-1",
      username: "janedoe",
      password: "password123",
      name: "Jane Doe",
      initials: "JD",
      email: "jane.doe@email.com",
      phone: "(555) 123-4567",
      location: "New York, NY",
      title: "Registered Nurse",
      experience: "5+ years",
      skills: ["Critical Care", "Pediatrics", "BLS Certified", "ACLS Certified", "IV Therapy"],
    };
    this.users.set(defaultUser.id, defaultUser);

    // Seed jobs
    const seedJobs: Job[] = [
      {
        id: "job-1",
        title: "Registered Nurse - ICU",
        company: "Metro General Hospital",
        location: "New York, NY",
        type: "Full-time",
        salary: "$75k - $95k",
        description: "Join our ICU team providing critical care to patients.",
        requirements: ["BSN required", "2+ years ICU experience", "BLS/ACLS certified"],
        isUrgent: true,
        postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: "job-2",
        title: "Medical Technician",
        company: "City Health Clinic",
        location: "Brooklyn, NY",
        type: "Full-time",
        salary: "$55k - $70k",
        description: "Perform diagnostic tests and maintain laboratory equipment.",
        requirements: ["Associate degree", "Medical technician certification", "Lab experience"],
        isUrgent: false,
        postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: "job-3",
        title: "Physical Therapist",
        company: "Wellness Recovery Center",
        location: "Manhattan, NY",
        type: "Part-time",
        salary: "$45/hr",
        description: "Help patients recover mobility and manage pain through therapy.",
        requirements: ["DPT degree", "State license", "Orthopedic experience preferred"],
        isUrgent: false,
        postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: "job-4",
        title: "Nurse Practitioner",
        company: "Family Care Medical",
        location: "Queens, NY",
        type: "Full-time",
        salary: "$95k - $120k",
        description: "Provide primary care services to patients of all ages.",
        requirements: ["MSN required", "NP certification", "3+ years experience"],
        isUrgent: true,
        postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: "job-5",
        title: "Pharmacy Technician",
        company: "MedPharm Plus",
        location: "Staten Island, NY",
        type: "Full-time",
        salary: "$40k - $50k",
        description: "Assist pharmacists in preparing and dispensing medications.",
        requirements: ["PTCB certification", "Retail pharmacy experience", "Customer service skills"],
        isUrgent: false,
        postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      },
      {
        id: "job-6",
        title: "Emergency Room Nurse",
        company: "St. Mary's Medical Center",
        location: "Bronx, NY",
        type: "Full-time",
        salary: "$80k - $100k",
        description: "Fast-paced ER environment requiring quick decision-making.",
        requirements: ["BSN required", "ER experience", "Trauma certification"],
        isUrgent: true,
        postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ];
    
    for (const job of seedJobs) {
      this.jobs.set(job.id, job);
    }

    // Seed applications
    const seedApplications: Application[] = [
      {
        id: "app-1",
        userId: "user-1",
        jobId: "job-1",
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@email.com",
        phone: "(555) 123-4567",
        experience: "5-10",
        specialization: "nursing",
        coverLetter: "I am excited to join your ICU team...",
        status: "interview",
        appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: "app-2",
        userId: "user-1",
        jobId: "job-2",
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@email.com",
        phone: "(555) 123-4567",
        experience: "5-10",
        specialization: "technician",
        coverLetter: "Looking to expand my skills in medical technology...",
        status: "reviewing",
        appliedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: "app-3",
        userId: "user-1",
        jobId: "job-3",
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@email.com",
        phone: "(555) 123-4567",
        experience: "5-10",
        specialization: "therapist",
        coverLetter: "Physical therapy has always been a passion...",
        status: "pending",
        appliedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      },
      {
        id: "app-4",
        userId: "user-1",
        jobId: "job-5",
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@email.com",
        phone: "(555) 123-4567",
        experience: "5-10",
        specialization: "pharmacy",
        coverLetter: "My attention to detail makes me a great fit...",
        status: "offered",
        appliedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
      },
    ];

    for (const app of seedApplications) {
      this.applications.set(app.id, app);
    }
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      id,
      username: insertUser.username,
      password: insertUser.password,
      name: insertUser.name,
      initials: insertUser.initials,
      email: insertUser.email,
      phone: insertUser.phone ?? null,
      location: insertUser.location ?? null,
      title: insertUser.title ?? null,
      experience: insertUser.experience ?? null,
      skills: insertUser.skills ?? null,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Job operations
  async getJobs(): Promise<Job[]> {
    return Array.from(this.jobs.values()).sort(
      (a, b) => new Date(b.postedAt!).getTime() - new Date(a.postedAt!).getTime()
    );
  }

  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const id = randomUUID();
    const job: Job = { 
      id,
      title: insertJob.title,
      company: insertJob.company,
      location: insertJob.location,
      type: insertJob.type,
      salary: insertJob.salary,
      description: insertJob.description ?? null,
      requirements: insertJob.requirements ?? null,
      isUrgent: insertJob.isUrgent ?? null,
      postedAt: new Date(),
    };
    this.jobs.set(id, job);
    return job;
  }

  async updateJob(id: string, updates: Partial<InsertJob>): Promise<Job | undefined> {
    const job = this.jobs.get(id);
    if (!job) return undefined;
    const updatedJob = { ...job, ...updates };
    this.jobs.set(id, updatedJob);
    return updatedJob;
  }

  async deleteJob(id: string): Promise<boolean> {
    return this.jobs.delete(id);
  }

  // Application operations
  async getApplications(userId?: string): Promise<Application[]> {
    const apps = Array.from(this.applications.values());
    const filtered = userId ? apps.filter(a => a.userId === userId) : apps;
    return filtered.sort(
      (a, b) => new Date(b.appliedAt!).getTime() - new Date(a.appliedAt!).getTime()
    );
  }

  async getApplication(id: string): Promise<Application | undefined> {
    return this.applications.get(id);
  }

  async getApplicationByUserAndJob(userId: string, jobId: string): Promise<Application | undefined> {
    return Array.from(this.applications.values()).find(
      (app) => app.userId === userId && app.jobId === jobId
    );
  }

  async createApplication(insertApp: InsertApplication): Promise<Application> {
    const id = randomUUID();
    const application: Application = { 
      id,
      userId: insertApp.userId,
      jobId: insertApp.jobId,
      firstName: insertApp.firstName,
      lastName: insertApp.lastName,
      email: insertApp.email,
      phone: insertApp.phone ?? null,
      experience: insertApp.experience ?? null,
      specialization: insertApp.specialization ?? null,
      coverLetter: insertApp.coverLetter ?? null,
      status: insertApp.status ?? "pending",
      appliedAt: new Date(),
    };
    this.applications.set(id, application);
    return application;
  }

  async updateApplicationStatus(id: string, status: string): Promise<Application | undefined> {
    const app = this.applications.get(id);
    if (!app) return undefined;
    const updatedApp = { ...app, status };
    this.applications.set(id, updatedApp);
    return updatedApp;
  }
}

export const storage = new MemStorage();
