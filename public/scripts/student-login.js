// Declare the supabase variable or ensure it's imported
const supabase = window.supabase // Assuming supabase is attached to the window object from supabase-config.js

const loginForm = document.getElementById("loginForm")
const otpSection = document.getElementById("otpSection")
const verifyOtpBtn = document.getElementById("verifyOtpBtn")
let currentEmail = ""
let currentPassword = ""

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const email = document.getElementById("email").value
  const password = document.getElementById("password").value
  const enrollment = document.getElementById("enrollment").value

  if (!email || !password || !enrollment) {
    showError("Please fill in all fields")
    return
  }

  currentEmail = email
  currentPassword = password

  try {
    // Sign in with email and password
    const { data, error } = await supabase.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) {
      // If no existing user, offer to create account
      showError("Account not found. Please create an account first.")
      setTimeout(() => {
        window.location.href = "/student-register.html"
      }, 2000)
      return
    }

    // In real implementation, send OTP email
    showOTPSection()
    showSuccess("OTP sent to your email!")
  } catch (err) {
    showError("Login failed: " + err.message)
  }
})

function showOTPSection() {
  loginForm.style.display = "none"
  otpSection.classList.remove("hidden")
}

verifyOtpBtn.addEventListener("click", async () => {
  const otp = document.getElementById("otp").value

  if (!otp || otp.length !== 6) {
    showError("Please enter a valid 6-digit OTP")
    return
  }

  // In production, verify OTP with backend
  // For demo, accept any 6-digit number
  if (/^\d{6}$/.test(otp)) {
    showSuccess("Login successful! Redirecting...")
    setTimeout(() => {
      window.location.href = "/student-dashboard.html"
    }, 1500)
  } else {
    showError("Invalid OTP")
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
