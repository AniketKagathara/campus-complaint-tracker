// Load stats from mock data
window.addEventListener("load", () => {
  // In production, fetch from complaints table
  const totalComplaints = 87
  const resolvedComplaints = 71
  const pendingComplaints = 16

  document.getElementById("stat-total").textContent = totalComplaints
  document.getElementById("stat-resolved").textContent = resolvedComplaints
  document.getElementById("stat-pending").textContent = pendingComplaints

  const responseRate = Math.round((resolvedComplaints / totalComplaints) * 100)
  document.getElementById("stat-response-rate").textContent = responseRate + "%"
})
