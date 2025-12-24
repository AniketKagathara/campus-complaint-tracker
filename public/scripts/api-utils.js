// API utilities for handling Supabase calls
class CTC_API {
  constructor(supabaseClient) {
    this.supabase = supabaseClient
  }

  // Student Methods
  async registerStudent(studentData) {
    try {
      const { email, password, enrollment_number, full_name, phone_number } = studentData

      // Sign up with auth
      const { data: authData, error: authError } = await this.supabase.auth.signUp({
        email,
        password,
      })

      if (authError) throw authError

      // Create student record
      const { data, error } = await this.supabase.from("students").insert({
        email,
        enrollment_number,
        full_name,
        phone_number,
      })

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async loginStudent(email, password) {
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getStudentProfile(studentId) {
    try {
      const { data, error } = await this.supabase.from("students").select("*").eq("id", studentId).single()

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // Complaint Methods
  async createComplaint(complaintData) {
    try {
      const { data, error } = await this.supabase.from("complaints").insert({
        student_id: complaintData.student_id,
        category_id: complaintData.category_id,
        title: complaintData.title,
        description: complaintData.description,
        priority: complaintData.priority || "medium",
        status: "open",
      })

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getStudentComplaints(studentId) {
    try {
      const { data, error } = await this.supabase
        .from("complaints")
        .select(
          `
        *,
        complaint_categories (name),
        complaint_history (*)
      `,
        )
        .eq("student_id", studentId)
        .order("created_at", { ascending: false })

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAllComplaints() {
    try {
      const { data, error } = await this.supabase
        .from("complaints")
        .select(
          `
        *,
        students (email, enrollment_number),
        complaint_categories (name),
        admins (full_name)
      `,
        )
        .order("created_at", { ascending: false })

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateComplaintStatus(complaintId, status, response_text = null) {
    try {
      const updateData = {
        status,
        updated_at: new Date().toISOString(),
      }

      if (response_text) {
        updateData.response_text = response_text
        updateData.response_date = new Date().toISOString()
      }

      const { data, error } = await this.supabase.from("complaints").update(updateData).eq("id", complaintId)

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getComplaintsByCategory(category) {
    try {
      const { data, error } = await this.supabase
        .from("complaints")
        .select(
          `
        *,
        complaint_categories (name)
      `,
        )
        .eq("complaint_categories.name", category)
        .order("created_at", { ascending: false })

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getComplaintStats() {
    try {
      const { data: allComplaints, error } = await this.supabase.from("complaints").select("status")

      if (error) throw error

      const stats = {
        total: allComplaints.length,
        open: allComplaints.filter((c) => c.status === "open").length,
        under_review: allComplaints.filter((c) => c.status === "under-review").length,
        resolved: allComplaints.filter((c) => c.status === "resolved").length,
      }

      return { data: stats, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  // Admin Methods
  async getAdmins() {
    try {
      const { data, error } = await this.supabase.from("admins").select("*").eq("is_active", true)

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async createAdmin(adminData) {
    try {
      const { data, error } = await this.supabase.from("admins").insert({
        username: adminData.username,
        email: adminData.email,
        full_name: adminData.full_name,
        department: adminData.department,
        password_hash: adminData.password_hash,
        is_active: true,
      })

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async deleteAdmin(adminId) {
    try {
      const { data, error } = await this.supabase.from("admins").update({ is_active: false }).eq("id", adminId)

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // Categories
  async getCategories() {
    try {
      const { data, error } = await this.supabase.from("complaint_categories").select("*").eq("is_active", true)

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // Site Settings
  async getSiteSetting(key) {
    try {
      const { data, error } = await this.supabase.from("site_settings").select("value").eq("key", key).single()

      return { data: data?.value, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateSiteSetting(key, value) {
    try {
      const { data, error } = await this.supabase
        .from("site_settings")
        .upsert({ key, value, updated_at: new Date().toISOString() })

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // Analytics
  async getAnalytics(period = "month") {
    try {
      const { data: complaints, error } = await this.supabase
        .from("complaints")
        .select("created_at, status, category_id")

      if (error) throw error

      // Mock analytics processing
      const analytics = {
        totalComplaints: complaints.length,
        resolvedRate: ((complaints.filter((c) => c.status === "resolved").length / complaints.length) * 100).toFixed(2),
        averageResolutionTime: "3.2 days",
        peakDay: "Monday",
      }

      return { data: analytics, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// Create API instance
const ctcAPI = new CTC_API(window.supabase || {})
