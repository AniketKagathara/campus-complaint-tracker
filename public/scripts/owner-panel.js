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
  localStorage.removeItem("owner_session")
  window.location.href = "/owner-login.html"
})

function showPage(pageName) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"))
  document.getElementById(`${pageName}-page`).classList.add("active")
}

// Check session
window.addEventListener("load", () => {
  const session = localStorage.getItem("owner_session")
  if (!session) {
    window.location.href = "/owner-login.html"
    return
  }

  loadOwnerDashboard()
})

function loadOwnerDashboard() {
  // Load mock data
  document.getElementById("totalUsers").textContent = "150"
  document.getElementById("systemComplaints").textContent = "89"
  document.getElementById("resolveRate").textContent = "82%"
  document.getElementById("activeAdmins").textContent = "5"
}

// Settings Form
document.getElementById("settingsForm")?.addEventListener("submit", (e) => {
  e.preventDefault()
  showSuccess("Settings saved successfully!")
})

// About Form
document.getElementById("aboutForm")?.addEventListener("submit", (e) => {
  e.preventDefault()
  showSuccess("About page content updated!")
})

// Add Admin
document.getElementById("addAdminBtn")?.addEventListener("click", () => {
  document.getElementById("addAdminModal").classList.remove("hidden")
})

function closeAddAdminModal() {
  document.getElementById("addAdminModal").classList.add("hidden")
}

document.getElementById("addAdminForm")?.addEventListener("submit", (e) => {
  e.preventDefault()
  showSuccess("Admin user created successfully!")
  closeAddAdminModal()
  e.target.reset()
})

function showSuccess(message) {
  const alert = document.createElement("div")
  alert.className = "alert alert-success"
  alert.textContent = message
  document.body.insertBefore(alert, document.body.firstChild)
  setTimeout(() => alert.remove(), 4000)
}

function showError(message) {
  const alert = document.createElement("div")
  alert.className = "alert alert-danger"
  alert.textContent = message
  document.body.insertBefore(alert, document.body.firstChild)
  setTimeout(() => alert.remove(), 4000)
}
