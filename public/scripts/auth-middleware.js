// Authentication middleware for protecting pages

class AuthMiddleware {
  constructor() {
    this.SESSION_KEYS = {
      STUDENT: "student_session",
      ADMIN: "admin_session",
      OWNER: "owner_session",
    }
  }

  // Check if user is authenticated as student
  isStudentAuthenticated() {
    const session = localStorage.getItem(this.SESSION_KEYS.STUDENT)
    return !!session
  }

  // Check if user is authenticated as admin
  isAdminAuthenticated() {
    const session = localStorage.getItem(this.SESSION_KEYS.ADMIN)
    return !!session
  }

  // Check if user is authenticated as owner
  isOwnerAuthenticated() {
    const session = localStorage.getItem(this.SESSION_KEYS.OWNER)
    return !!session
  }

  // Protect student pages
  protectStudentPage() {
    if (!this.isStudentAuthenticated()) {
      window.location.href = "/student-login.html"
    }
  }

  // Protect admin pages
  protectAdminPage() {
    if (!this.isAdminAuthenticated()) {
      window.location.href = "/admin-login.html"
    }
  }

  // Protect owner pages
  protectOwnerPage() {
    if (!this.isOwnerAuthenticated()) {
      window.location.href = "/owner-login.html"
    }
  }

  // Get current session
  getSession(role) {
    const key = this.SESSION_KEYS[role.toUpperCase()] || null
    if (!key) return null
    const session = localStorage.getItem(key)
    return session ? JSON.parse(session) : null
  }

  // Set session
  setSession(role, sessionData) {
    const key = this.SESSION_KEYS[role.toUpperCase()]
    if (key) {
      localStorage.setItem(key, JSON.stringify(sessionData))
    }
  }

  // Clear session
  clearSession(role) {
    const key = this.SESSION_KEYS[role.toUpperCase()]
    if (key) {
      localStorage.removeItem(key)
    }
  }

  // Clear all sessions (logout)
  clearAllSessions() {
    Object.values(this.SESSION_KEYS).forEach((key) => {
      localStorage.removeItem(key)
    })
  }
}

// Create middleware instance
const authMiddleware = new AuthMiddleware()
