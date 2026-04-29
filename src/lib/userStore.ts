/**
 * In-memory user store + bcrypt helpers.
 * In production, replace with Prisma + PostgreSQL.
 */
import bcrypt from "bcryptjs";

export type UserPlan = "free" | "pro" | "enterprise" | "admin";
export type UserRole = "user" | "admin" | "super_admin";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  plan: UserPlan;
  role: UserRole;
  status: "active" | "suspended" | "pending";
  emailVerified: boolean;
  verifyToken?: string;
  resetToken?: string;
  resetTokenExpiry?: number;
  createdAt: string;
}

// ─── Seed users (hashed at startup) ────────────────────────────────────────────
const RAW_USERS = [
  { id: "u0", name: "Habibullah",         email: "habibullah1980@gmail.com", password: "H@bib8963",  plan: "admin" as UserPlan,       role: "super_admin" as UserRole, status: "active" as const,    emailVerified: true  },
  { id: "u1", name: "Alex Admin",         email: "admin@demo.com",           password: "admin1234",  plan: "enterprise" as UserPlan,  role: "admin" as UserRole,       status: "active" as const,    emailVerified: true  },
  { id: "u2", name: "Pro Demo User",      email: "pro@demo.com",             password: "demo1234",   plan: "pro" as UserPlan,         role: "user" as UserRole,        status: "active" as const,    emailVerified: true  },
  { id: "u3", name: "Free Demo User",     email: "free@demo.com",            password: "demo1234",   plan: "free" as UserPlan,        role: "user" as UserRole,        status: "active" as const,    emailVerified: true  },
  { id: "u4", name: "Enterprise Demo",    email: "enterprise@demo.com",      password: "demo1234",   plan: "enterprise" as UserPlan,  role: "user" as UserRole,        status: "active" as const,    emailVerified: true  },
];

// Global store (persists across hot-reloads in dev via globalThis)
declare global {
  // eslint-disable-next-line no-var
  var __aetherisUsers: StoredUser[] | undefined;
}

function initUsers(): StoredUser[] {
  return RAW_USERS.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    passwordHash: bcrypt.hashSync(u.password, 10),
    plan: u.plan,
    role: u.role,
    status: u.status,
    emailVerified: u.emailVerified,
    createdAt: new Date().toISOString(),
  }));
}

export function getUsers(): StoredUser[] {
  if (!global.__aetherisUsers) {
    global.__aetherisUsers = initUsers();
  }
  return global.__aetherisUsers;
}

export function findByEmail(email: string): StoredUser | undefined {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

export function findById(id: string): StoredUser | undefined {
  return getUsers().find(u => u.id === id);
}

export function createUser(data: Omit<StoredUser, "id" | "createdAt">): StoredUser {
  const user: StoredUser = {
    ...data,
    id: `u-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  getUsers().push(user);
  return user;
}

export function updateUser(id: string, data: Partial<StoredUser>): StoredUser | null {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...data };
  return users[idx];
}

export function verifyPassword(plain: string, hash: string): boolean {
  return bcrypt.compareSync(plain, hash);
}

export function hashPassword(plain: string): string {
  return bcrypt.hashSync(plain, 10);
}
