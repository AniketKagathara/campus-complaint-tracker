document.getElementById("ownerLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault()

  const username = document.getElementById("ownerUsername").value
  const password = document.getElementById("ownerPassword").value

  // Mock validation - in production, verify against owners table
  if (username && password.length >= 6) {
    localStorage.setItem(
      "owner_session",
      JSON.stringify({
        username,
        role: "owner",
        login_time: new Date().toISOString(),
      }),
    )
    showSuccess("Login successful! Redirecting...")
    setTimeout(() => {
      window.location.href = "/owner-panel.html"
    }, 1500)
  } else {
    showError("Invalid credentials")
  }
})

function showError(message) {
  const alert = document.createElement("div")
  alert.className = "alert alert-danger"
  alert.textContent = message
  document.body.insertBefore(alert, document.body.firstChild)
  setTimeout(() => alert.remove(), 4000)
}

function showSuccess(message) {
  const alert = document.createElement("div")
  alert.className = "alert alert-success"
  alert.textContent = message
  document.body.insertBefore(alert, document.body.firstChild)
}
