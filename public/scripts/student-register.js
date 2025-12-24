const registerForm = document.getElementById("registerForm")
const supabase = window.supabase // Declare the supabase variable

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const fullName = document.getElementById("fullName").value
  const enrollment = document.getElementById("enrollment").value
  const email = document.getElementById("email").value
  const phone = document.getElementById("phone").value
  const password = document.getElementById("password").value
  const confirmPassword = document.getElementById("confirmPassword").value

  if (!fullName || !enrollment || !email || !password || !confirmPassword) {
    showError("Please fill in all required fields")
    return
  }

  if (password !== confirmPassword) {
    showError("Passwords do not match")
    return
  }

  if (password.length < 6) {
    showError("Password must be at least 6 characters")
    return
  }

  try {
    // Sign up with Supabase Auth
    const { data, error } = await supabase.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          enrollment_number: enrollment,
          phone_number: phone,
        },
      },
    })

    if (error) {
      showError("Registration failed: " + error.message)
      return
    }

    // Create student record in database
    const { data: studentData, error: dbError } = await supabase.from("students").insert({
      email,
      enrollment_number: enrollment,
      full_name: fullName,
      phone_number: phone,
    })

    if (dbError) {
      showError("Failed to create account: " + dbError.message)
      return
    }

    showSuccess("Registration successful! Redirecting to login...")
    setTimeout(() => {
      window.location.href = "/student-login.html"
    }, 2000)
  } catch (err) {
    showError("Error: " + err.message)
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
