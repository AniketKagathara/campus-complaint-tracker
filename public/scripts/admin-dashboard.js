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
  localStorage.removeItem("admin_session")
  window.location.href = "/admin-login.html"
})

function showPage(pageName) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"))
  document.getElementById(`${pageName}-page`).classList.add("active")
}

// Load admin data
window.addEventListener("load", async () => {
  const session = localStorage.getItem("admin_session")
  if (!session) {
    window.location.href = "/admin-login.html"
    return
  }

  loadAdminDashboard()
})

async function loadAdminDashboard() {
  // Mock complaints data
  const complaints = [
    {
      id: 1,
      studentId: "STU001",
      title: "Cafeteria Cleanliness",
      category: "Cleanliness",
      status: "open",
      priority: "high",
      createdAt: "2025-12-20",
      description: "The cafeteria needs immediate cleaning",
    },
    {
      id: 2,
      studentId: "STU002",
      title: "Broken Bench in Auditorium",
      category: "Infrastructure",
      status: "under-review",
      priority: "medium",
      createdAt: "2025-12-18",
      description: "Bench seat is broken and unsafe",
    },
    {
      id: 3,
      studentId: "STU003",
      title: "Faculty Conduct Issue",
      category: "Faculty",
      status: "resolved",
      priority: "high",
      createdAt: "2025-12-15",
      description: "Inappropriate conduct in class",
    },
  ]

  updateAdminStats(complaints)
  displayAdminComplaints(complaints)
  displayCategoryStats(complaints)
  populateComplaintSelect(complaints)
}

function updateAdminStats(complaints) {
  document.getElementById("adminTotal").textContent = complaints.length
  document.getElementById("adminOpen").textContent = complaints.filter((c) => c.status === "open").length
  document.getElementById("adminInProgress").textContent = complaints.filter((c) => c.status === "under-review").length
  document.getElementById("adminResolved").textContent = complaints.filter((c) => c.status === "resolved").length
}

function displayAdminComplaints(complaints) {
  const recentList = document.getElementById("adminRecentList")
  const allList = document.getElementById("adminComplaintsList")

  if (complaints.length === 0) {
    recentList.innerHTML = '<p class="empty-state">No complaints</p>'
    allList.innerHTML = '<p class="empty-state">No complaints found</p>'
    return
  }

  const recentHTML = complaints
    .slice(0, 5)
    .map(
      (c) => `
    <div class="admin-complaint-item">
      <div class="complaint-header">
        <h3>${c.title}</h3>
        <span class="status-badge status-${c.status}">${c.status}</span>
      </div>
      <p>${c.description.substring(0, 80)}...</p>
      <div class="complaint-meta">
        <small>${c.category}</small>
        <small>Priority: ${c.priority}</small>
        <small>${c.createdAt}</small>
      </div>
    </div>
  `,
    )
    .join("")

  recentList.innerHTML = recentHTML

  const allHTML = complaints
    .map(
      (c) => `
    <div class="admin-complaint-item clickable">
      <div class="complaint-header">
        <h3>${c.title}</h3>
        <span class="status-badge status-${c.status}">${c.status}</span>
      </div>
      <p>${c.description}</p>
      <div class="complaint-meta">
        <small>ID: ${c.studentId}</small>
        <small>${c.category}</small>
        <small>Priority: ${c.priority}</small>
        <small>${c.createdAt}</small>
      </div>
    </div>
  `,
    )
    .join("")

  allList.innerHTML = allHTML
}

function displayCategoryStats(complaints) {
  const categories = {}
  complaints.forEach((c) => {
    categories[c.category] = (categories[c.category] || 0) + 1
  })

  const html = Object.entries(categories)
    .map(
      ([cat, count]) => `
    <div class="category-stat">
      <span class="category-name">${cat}</span>
      <span class="category-count">${count}</span>
    </div>
  `,
    )
    .join("")

  document.getElementById("categoryStats").innerHTML = html || '<p class="empty-state">No data</p>'
}

function populateComplaintSelect(complaints) {
  const select = document.getElementById("complaintSelect")
  const options = complaints
    .map(
      (c) => `
    <option value="${c.id}">${c.title} (${c.category})</option>
  `,
    )
    .join("")
  select.innerHTML = '<option value="">Choose a complaint...</option>' + options
}

// Response form
document.getElementById("responseForm").addEventListener("submit", (e) => {
  e.preventDefault()
  alert("Response sent successfully!")
  e.target.reset()
  showPage("complaints")
  document.querySelector('[data-page="complaints"]').classList.add("active")
})

// Filter listeners
document.getElementById("adminStatusFilter")?.addEventListener("change", () => {
  // Implement filtering logic
})

document.getElementById("categoryFilter")?.addEventListener("change", () => {
  // Implement filtering logic
})
