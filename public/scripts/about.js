// Load about content from Supabase
window.addEventListener("load", async () => {
  loadAboutContent()
  loadTeamMembers()
})

async function loadAboutContent() {
  // Mock data - in production, fetch from site_settings table
  const content = {
    mission:
      "To provide a confidential, transparent, and secure platform where students can report campus issues without fear, ensuring their concerns are heard, tracked, and addressed promptly.",
    problem:
      "Students often face challenges in reporting issues due to fear of retaliation, lack of clear processes, or concerns about confidentiality. CTC addresses these challenges by providing an anonymous, organized reporting system.",
    solution:
      "CTC is a comprehensive platform that enables anonymous complaint submission, real-time tracking, and transparent communication between students and administration.",
  }

  document.getElementById("missionText").textContent = content.mission
  document.getElementById("problemText").textContent = content.problem
}

async function loadTeamMembers() {
  // Mock team data
  const team = [
    { name: "Rajesh Kumar", role: "Project Lead", email: "rajesh@ctc.edu" },
    { name: "Priya Sharma", role: "Backend Developer", email: "priya@ctc.edu" },
    { name: "Amit Singh", role: "Frontend Developer", email: "amit@ctc.edu" },
    { name: "Neha Patel", role: "UI/UX Designer", email: "neha@ctc.edu" },
  ]

  const teamHTML = team
    .map(
      (member) => `
    <div class="team-card">
      <div class="team-avatar">${member.name
        .split(" ")
        .map((n) => n[0])
        .join("")}</div>
      <h3>${member.name}</h3>
      <p class="team-role">${member.role}</p>
      <p class="team-email">${member.email}</p>
    </div>
  `,
    )
    .join("")

  document.getElementById("teamContainer").innerHTML = teamHTML
}
