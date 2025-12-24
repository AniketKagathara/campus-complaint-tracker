// Supabase configuration
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://your-project.supabase.co"
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-anon-key"

// Simplified Supabase client implementation for vanilla JS
class SupabaseClient {
  constructor(url, key) {
    this.url = url
    this.key = key
  }

  async signUp(email, password, metadata = {}) {
    try {
      const response = await fetch(`${this.url}/auth/v1/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: this.key,
        },
        body: JSON.stringify({
          email,
          password,
          data: metadata,
        }),
      })
      const data = await response.json()
      if (data.error) throw new Error(data.error.message)
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  async signInWithPassword(email, password) {
    try {
      const response = await fetch(`${this.url}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: this.key,
        },
        body: JSON.stringify({
          email,
          password,
        }),
      })
      const data = await response.json()
      if (data.error) throw new Error(data.error.message)
      // Store session in localStorage
      if (data.session) {
        localStorage.setItem("supabase_session", JSON.stringify(data.session))
      }
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  async signOut() {
    localStorage.removeItem("supabase_session")
    return { error: null }
  }

  getSession() {
    const session = localStorage.getItem("supabase_session")
    return session ? JSON.parse(session) : null
  }

  async request(method, table, options = {}) {
    const session = this.getSession()
    const headers = {
      apikey: this.key,
      "Content-Type": "application/json",
    }

    if (session) {
      headers["Authorization"] = `Bearer ${session.access_token}`
    }

    let url = `${this.url}/rest/v1/${table}`
    let body = null

    if (options.query) {
      url += "?" + new URLSearchParams(options.query).toString()
    }

    if (["POST", "PATCH", "PUT"].includes(method)) {
      body = JSON.stringify(options.data)
    }

    try {
      const response = await fetch(url, {
        method,
        headers,
        body,
      })

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.statusText}`)
      }

      const data = await response.json()
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  from(table) {
    return {
      select: async (query) => this.request("GET", table, { query: { select: query } }),
      insert: async (data) => this.request("POST", table, { data }),
      update: async (data, filter) => this.request("PATCH", table, { data, query: filter }),
      delete: async (filter) => this.request("DELETE", table, { query: filter }),
    }
  }
}

// Create Supabase instance
const supabase = new SupabaseClient(SUPABASE_URL, SUPABASE_KEY)

if (typeof module !== "undefined" && module.exports) {
  module.exports = { supabase }
}
