// Simplified in-memory session storage for development
const sessions = new Map();
const users = new Map();

export class ReplitAuth {
  static async createSession(userId: string, userData: any) {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessions.set(sessionId, {
      userId,
      userData,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days
    });
    return sessionId;
  }

  static async getSession(sessionId: string) {
    try {
      const session = sessions.get(sessionId);
      if (!session) return null;
      
      // Check if session is expired
      if (new Date(session.expiresAt) < new Date()) {
        sessions.delete(sessionId);
        return null;
      }
      
      return session;
    } catch {
      return null;
    }
  }

  static async deleteSession(sessionId: string) {
    sessions.delete(sessionId);
  }

  static async createUser(userData: any) {
    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const user = {
      id: userId,
      ...userData,
      createdAt: new Date().toISOString()
    };
    users.set(userId, user);
    return userId;
  }

  static async getUser(userId: string) {
    return users.get(userId);
  }

  static async updateUser(userId: string, updates: any) {
    const user = users.get(userId);
    if (user) {
      const updatedUser = {
        ...user,
        ...updates,
        updatedAt: new Date().toISOString()
      };
      users.set(userId, updatedUser);
      return updatedUser;
    }
    return user;
  }
}