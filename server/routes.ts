import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJobSchema, insertApplicationSchema, insertUserSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get current user (using default user for now)
  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser("user-1");
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  // Update user profile
  app.patch("/api/user", async (req, res) => {
    try {
      const updates = req.body;
      const user = await storage.updateUser("user-1", updates);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  // Get all jobs
  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await storage.getJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch jobs" });
    }
  });

  // Get single job
  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(req.params.id);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch job" });
    }
  });

  // Create job
  app.post("/api/jobs", async (req, res) => {
    try {
      const parsed = insertJobSchema.parse(req.body);
      const job = await storage.createJob(parsed);
      res.status(201).json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid job data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create job" });
    }
  });

  // Update job
  app.patch("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.updateJob(req.params.id, req.body);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ error: "Failed to update job" });
    }
  });

  // Delete job
  app.delete("/api/jobs/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteJob(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete job" });
    }
  });

  // Get user's applications
  app.get("/api/applications", async (req, res) => {
    try {
      const userId = "user-1"; // Using default user
      const applications = await storage.getApplications(userId);
      
      // Enrich with job data
      const enrichedApps = await Promise.all(
        applications.map(async (app) => {
          const job = await storage.getJob(app.jobId);
          return {
            ...app,
            jobTitle: job?.title || "Unknown Position",
            company: job?.company || "Unknown Company",
          };
        })
      );
      
      res.json(enrichedApps);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  // Get single application
  app.get("/api/applications/:id", async (req, res) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      
      const job = await storage.getJob(application.jobId);
      res.json({
        ...application,
        jobTitle: job?.title || "Unknown Position",
        company: job?.company || "Unknown Company",
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch application" });
    }
  });

  // Create application
  app.post("/api/applications", async (req, res) => {
    try {
      const userId = "user-1"; // Using default user
      const applicationData = { ...req.body, userId };
      
      // Check if already applied
      const existing = await storage.getApplicationByUserAndJob(userId, applicationData.jobId);
      if (existing) {
        return res.status(409).json({ error: "You have already applied for this job" });
      }
      
      const parsed = insertApplicationSchema.parse(applicationData);
      const application = await storage.createApplication(parsed);
      
      const job = await storage.getJob(application.jobId);
      res.status(201).json({
        ...application,
        jobTitle: job?.title || "Unknown Position",
        company: job?.company || "Unknown Company",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid application data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create application" });
    }
  });

  // Update application status
  app.patch("/api/applications/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      
      const application = await storage.updateApplicationStatus(req.params.id, status);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      
      const job = await storage.getJob(application.jobId);
      res.json({
        ...application,
        jobTitle: job?.title || "Unknown Position",
        company: job?.company || "Unknown Company",
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to update application status" });
    }
  });

  // Get stats for dashboard
  app.get("/api/stats", async (req, res) => {
    try {
      const userId = "user-1";
      const jobs = await storage.getJobs();
      const applications = await storage.getApplications(userId);
      
      const companies = new Set(jobs.map(j => j.company));
      const interviews = applications.filter(a => a.status === "interview").length;
      
      res.json({
        openJobs: jobs.length,
        applications: applications.length,
        companies: companies.size,
        interviews,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  return httpServer;
}
