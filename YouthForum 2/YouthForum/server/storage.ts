import { 
  type Board, 
  type InsertBoard,
  type Thread,
  type InsertThread,
  type Reply,
  type InsertReply
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Boards
  getAllBoards(): Promise<Board[]>;
  getBoard(code: string): Promise<Board | undefined>;
  createBoard(board: InsertBoard): Promise<Board>;
  
  // Threads
  getThreadsByBoard(boardCode: string): Promise<Thread[]>;
  getThread(id: string): Promise<Thread | undefined>;
  createThread(thread: InsertThread): Promise<Thread>;
  
  // Replies
  getRepliesByThread(threadId: string): Promise<Reply[]>;
  createReply(reply: InsertReply): Promise<Reply>;
  
  // Stats
  getThreadReplyCount(threadId: string): Promise<number>;
}

export class MemStorage implements IStorage {
  private boards: Map<string, Board>;
  private threads: Map<string, Thread>;
  private replies: Map<string, Reply>;

  constructor() {
    this.boards = new Map();
    this.threads = new Map();
    this.replies = new Map();
    
    // Initialize default boards
    this.initializeDefaultBoards();
  }

  private async initializeDefaultBoards() {
    const defaultBoards: InsertBoard[] = [
      { code: 'gen', name: 'General', description: 'Discusión general de cualquier tema' },
      { code: 'dep', name: 'Deportes', description: 'Habla sobre fútbol, basketball y más' },
      { code: 'mus', name: 'Música', description: 'Comparte y discute tu música favorita' },
      { code: 'tec', name: 'Tecnología', description: 'Gadgets, programación y tech en general' },
    ];

    for (const board of defaultBoards) {
      await this.createBoard(board);
    }
  }

  // Boards
  async getAllBoards(): Promise<Board[]> {
    return Array.from(this.boards.values());
  }

  async getBoard(code: string): Promise<Board | undefined> {
    return Array.from(this.boards.values()).find(b => b.code === code);
  }

  async createBoard(insertBoard: InsertBoard): Promise<Board> {
    const id = randomUUID();
    const board: Board = { ...insertBoard, id };
    this.boards.set(id, board);
    return board;
  }

  // Threads
  async getThreadsByBoard(boardCode: string): Promise<Thread[]> {
    return Array.from(this.threads.values())
      .filter(t => t.boardCode === boardCode)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async getThread(id: string): Promise<Thread | undefined> {
    return this.threads.get(id);
  }

  async createThread(insertThread: InsertThread): Promise<Thread> {
    const id = randomUUID();
    const thread: Thread = { 
      ...insertThread,
      imageUrl: insertThread.imageUrl ?? null,
      id,
      timestamp: new Date()
    };
    this.threads.set(id, thread);
    return thread;
  }

  // Replies
  async getRepliesByThread(threadId: string): Promise<Reply[]> {
    return Array.from(this.replies.values())
      .filter(r => r.threadId === threadId)
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  async createReply(insertReply: InsertReply): Promise<Reply> {
    const id = randomUUID();
    const reply: Reply = { 
      ...insertReply,
      imageUrl: insertReply.imageUrl ?? null,
      id,
      timestamp: new Date()
    };
    this.replies.set(id, reply);
    return reply;
  }

  // Stats
  async getThreadReplyCount(threadId: string): Promise<number> {
    return Array.from(this.replies.values())
      .filter(r => r.threadId === threadId)
      .length;
  }
}

export const storage = new MemStorage();
