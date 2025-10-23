import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertThreadSchema, insertReplySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all boards
  app.get("/api/boards", async (_req, res) => {
    try {
      const boards = await storage.getAllBoards();
      res.json(boards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch boards" });
    }
  });

  // Get threads for a board with reply counts
  app.get("/api/boards/:code/threads", async (req, res) => {
    try {
      const { code } = req.params;
      const threads = await storage.getThreadsByBoard(code);
      
      // Add reply counts
      const threadsWithCounts = await Promise.all(
        threads.map(async (thread) => {
          const replyCount = await storage.getThreadReplyCount(thread.id);
          return { ...thread, replyCount };
        })
      );
      
      res.json(threadsWithCounts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch threads" });
    }
  });

  // Create a new thread
  app.post("/api/boards/:code/threads", async (req, res) => {
    try {
      const { code } = req.params;
      
      // Validate board exists
      const board = await storage.getBoard(code);
      if (!board) {
        return res.status(404).json({ error: "Board not found" });
      }

      // Validate request body
      const threadData = insertThreadSchema.parse({
        ...req.body,
        boardCode: code,
      });

      const thread = await storage.createThread(threadData);
      res.status(201).json(thread);
    } catch (error) {
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ error: "Invalid thread data" });
      }
      res.status(500).json({ error: "Failed to create thread" });
    }
  });

  // Get thread with all replies
  app.get("/api/threads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      
      const thread = await storage.getThread(id);
      if (!thread) {
        return res.status(404).json({ error: "Thread not found" });
      }

      const replies = await storage.getRepliesByThread(id);
      
      res.json({ ...thread, replies });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch thread" });
    }
  });

  // Create a reply
  app.post("/api/threads/:id/replies", async (req, res) => {
    try {
      const { id } = req.params;
      
      // Validate thread exists
      const thread = await storage.getThread(id);
      if (!thread) {
        return res.status(404).json({ error: "Thread not found" });
      }

      // Validate request body
      const replyData = insertReplySchema.parse({
        ...req.body,
        threadId: id,
      });

      const reply = await storage.createReply(replyData);
      res.status(201).json(reply);
    } catch (error) {
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ error: "Invalid reply data" });
      }
      res.status(500).json({ error: "Failed to create reply" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
