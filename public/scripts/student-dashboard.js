// Import Supabase client (global variable from supabase-config.js)
const supabase = window.supabase

// Function to show success message
function showSuccess(message) {
  const successDiv = document.createElement("div")
  successDiv.className = "alert alert-success"
  successDiv.textContent = message
  document.body.appendChild(successDiv)
  setTimeout(() => {
    document.body.removeChild(successDiv)
  }, 3000)
}

// Navigation
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault()
    const page = item.getAttribute("data-page")
    showPage(page)
    document.querySelectorAll(".nav-item").forEach((i) => i.classList.remove("active"))
    item.classList.add("active")
  })
})

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  supabase.signOut()
  window.location.href = "/"
})

// Page navigation
function showPage(pageName) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"))
  document.getElementById(`${pageName}-page`).classList.add("active")
}

// Load student data on page load
window.addEventListener("load", async () => {
  const session = supabase.getSession()
  if (!session) {
    window.location.href = "/student-login.html"
    return
  }

  // Load student profile
  loadStudentProfile()
  loadComplaints()
})

async function loadStudentProfile() {
  const session = supabase.getSession()
  if (!session) return

  // In production, fetch from students table
  const studentEmail = session.user?.email || "Student"
  document.getElementById("studentName").textContent = `Welcome, ${studentEmail}`
}

async function loadComplaints() {
  const session = supabase.getSession()
  if (!session) return

  // Mock data for demo
  const complaints = [
    {
      id: 1,
      title: "Cafeteria Cleanliness",
      description: "The cafeteria needs immediate cleaning",
      category: "Cleanliness",
      status: "open",
      createdAt: "2025-12-20",
    },
    {
      id: 2,
      title: "Broken Bench in Auditorium",
      description: "Bench seat is broken and unsafe",
      category: "Infrastructure",
      status: "under-review",
      createdAt: "2025-12-18",
    },
  ]

  displayComplaints(complaints)
  updateStats(complaints)
}

function displayComplaints(complaints) {
  const recentList = document.getElementById("recentList")
  const complaintsList = document.getElementById("complaintsList")

  if (complaints.length === 0) {
    recentList.innerHTML = '<p class="empty-state">No complaints yet. Start by reporting an issue!</p>'
    complaintsList.innerHTML = '<p class="empty-state">No complaints found.</p>'
    return
  }

  const recentHTML = complaints
    .slice(0, 3)
    .map(
      (c) => `
    <div class="complaint-item">
      <div class="complaint-header">
        <h3>${c.title}</h3>
        <span class="status-badge status-${c.status}">${c.status}</span>
      </div>
      <p>${c.description.substring(0, 100)}...</p>
      <small>${c.category} • ${c.createdAt}</small>
    </div>
  `,
    )
    .join("")

  recentList.innerHTML = recentHTML

  const allHTML = complaints
    .map(
      (c) => `
    <div class="complaint-item">
      <div class="complaint-header">
        <h3>${c.title}</h3>
        <span class="status-badge status-${c.status}">${c.status}</span>
      </div>
      <p>${c.description}</p>
      <small>${c.category} • ${c.createdAt}</small>
    </div>
  `,
    )
    .join("")

  complaintsList.innerHTML = allHTML
}

function updateStats(complaints) {
  document.getElementById("totalComplaints").textContent = complaints.length
  document.getElementById("pendingComplaints").textContent = complaints.filter((c) => c.status === "open").length
  document.getElementById("resolvedComplaints").textContent = complaints.filter((c) => c.status === "resolved").length
}

// New complaint form
document.getElementById("complaintForm").addEventListener("submit", async (e) => {
  e.preventDefault()

  const formData = new FormData(e.target)
  const complaint = {
    category: formData.get("category"),
    title: formData.get("title"),
    description: formData.get("description"),
    priority: formData.get("priority"),
  }

  showSuccess("Complaint submitted successfully!")
  e.target.reset()
  setTimeout(() => {
    showPage("dashboard")
    document.querySelector('[data-page="dashboard"]').classList.add("active")
  }, 1500)
})
