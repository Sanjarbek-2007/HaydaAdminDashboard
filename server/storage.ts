import { type User, type InsertUser, type UpdateUser, type Car, type InsertCar, type UpdateCar, type Report, type InsertReport, type Session, type InsertSession } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: UpdateUser): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  getAllUsers(): Promise<User[]>;

  // Car operations
  getCar(id: string): Promise<Car | undefined>;
  getCarByPlateNumber(plateNumber: string): Promise<Car | undefined>;
  createCar(car: InsertCar): Promise<Car>;
  updateCar(id: string, car: UpdateCar): Promise<Car | undefined>;
  deleteCar(id: string): Promise<boolean>;
  getAllCars(): Promise<Car[]>;

  // Report operations
  getReport(id: string): Promise<Report | undefined>;
  createReport(report: InsertReport): Promise<Report>;
  updateReportStatus(id: string, status: string): Promise<Report | undefined>;
  getAllReports(): Promise<Report[]>;
  getReportsByUser(userId: string): Promise<Report[]>;

  // Session operations
  createSession(session: InsertSession): Promise<Session>;
  getSession(token: string): Promise<Session | undefined>;
  deleteSession(token: string): Promise<boolean>;
  deleteUserSessions(userId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cars: Map<string, Car>;
  private reports: Map<string, Report>;
  private sessions: Map<string, Session>;

  constructor() {
    this.users = new Map();
    this.cars = new Map();
    this.reports = new Map();
    this.sessions = new Map();

    // Create default admin user
    const adminId = randomUUID();
    const admin: User = {
      id: adminId,
      username: "admin",
      email: "admin@example.com",
      password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
      firstName: "Admin",
      lastName: "User",
      phone: "+998901234567",
      role: "admin",
      status: "active",
      language: "en",
      lastLogin: new Date(),
      createdAt: new Date(),
    };
    this.users.set(adminId, admin);

    // Add sample cars
    const car1Id = randomUUID();
    const car1: Car = {
      id: car1Id,
      make: "Toyota",
      model: "Camry",
      year: "2023",
      plateNumber: "01A123BC",
      color: "White",
      vin: "1HGBH41JXMN109186",
      status: "active",
      location: "Tashkent Center",
      latitude: "41.2995",
      longitude: "69.2401",
      notes: "Company car",
      createdAt: new Date(),
    };
    this.cars.set(car1Id, car1);

    const car2Id = randomUUID();
    const car2: Car = {
      id: car2Id,
      make: "Honda",
      model: "Civic",
      year: "2022",
      plateNumber: "01B456DE",
      color: "Blue",
      vin: "2HGBH41JXMN109187",
      status: "maintenance",
      location: "Service Center",
      latitude: "41.3111",
      longitude: "69.2797",
      notes: "Regular maintenance",
      createdAt: new Date(),
    };
    this.cars.set(car2Id, car2);

    // Add sample users
    const user1Id = randomUUID();
    const user1: User = {
      id: user1Id,
      username: "alisher",
      email: "alisher@example.com",
      password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi",
      firstName: "Alisher",
      lastName: "Sadikov",
      phone: "+998901234567",
      role: "driver",
      status: "active",
      language: "uz",
      lastLogin: new Date(),
      createdAt: new Date(),
    };
    this.users.set(user1Id, user1);

    // Add sample reports
    const report1Id = randomUUID();
    const report1: Report = {
      id: report1Id,
      userId: user1Id,
      category: "technical",
      subject: "Car GPS not working",
      description: "The GPS system in car 01A123BC is not functioning properly.",
      status: "pending",
      createdAt: new Date(),
      resolvedAt: null,
    };
    this.reports.set(report1Id, report1);
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      lastLogin: null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updateUser: UpdateUser): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updateUser };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Car operations
  async getCar(id: string): Promise<Car | undefined> {
    return this.cars.get(id);
  }

  async getCarByPlateNumber(plateNumber: string): Promise<Car | undefined> {
    return Array.from(this.cars.values()).find(car => car.plateNumber === plateNumber);
  }

  async createCar(insertCar: InsertCar): Promise<Car> {
    const id = randomUUID();
    const car: Car = {
      ...insertCar,
      id,
      createdAt: new Date(),
    };
    this.cars.set(id, car);
    return car;
  }

  async updateCar(id: string, updateCar: UpdateCar): Promise<Car | undefined> {
    const car = this.cars.get(id);
    if (!car) return undefined;
    
    const updatedCar = { ...car, ...updateCar };
    this.cars.set(id, updatedCar);
    return updatedCar;
  }

  async deleteCar(id: string): Promise<boolean> {
    return this.cars.delete(id);
  }

  async getAllCars(): Promise<Car[]> {
    return Array.from(this.cars.values());
  }

  // Report operations
  async getReport(id: string): Promise<Report | undefined> {
    return this.reports.get(id);
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const id = randomUUID();
    const report: Report = {
      ...insertReport,
      id,
      createdAt: new Date(),
      resolvedAt: null,
    };
    this.reports.set(id, report);
    return report;
  }

  async updateReportStatus(id: string, status: string): Promise<Report | undefined> {
    const report = this.reports.get(id);
    if (!report) return undefined;
    
    const updatedReport = {
      ...report,
      status,
      resolvedAt: status === "resolved" ? new Date() : null,
    };
    this.reports.set(id, updatedReport);
    return updatedReport;
  }

  async getAllReports(): Promise<Report[]> {
    return Array.from(this.reports.values());
  }

  async getReportsByUser(userId: string): Promise<Report[]> {
    return Array.from(this.reports.values()).filter(report => report.userId === userId);
  }

  // Session operations
  async createSession(insertSession: InsertSession): Promise<Session> {
    const session: Session = {
      ...insertSession,
      createdAt: new Date(),
    };
    this.sessions.set(session.token, session);
    return session;
  }

  async getSession(token: string): Promise<Session | undefined> {
    return this.sessions.get(token);
  }

  async deleteSession(token: string): Promise<boolean> {
    return this.sessions.delete(token);
  }

  async deleteUserSessions(userId: string): Promise<boolean> {
    const userSessions = Array.from(this.sessions.entries())
      .filter(([, session]) => session.userId === userId);
    
    userSessions.forEach(([token]) => {
      this.sessions.delete(token);
    });
    
    return userSessions.length > 0;
  }
}

export const storage = new MemStorage();
