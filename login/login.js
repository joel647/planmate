import User from '../sign/user.js';

// Toggle password visibility
document.getElementById('checkbox').onchange = function(e) {
  const password = document.getElementById('password');
  password.type = e.target.checked ? 'text' : 'password';
  setTimeout(() => (password.type = 'password'), 500);
};

// Validation helpers
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isValidPassword(password) {
  return password.length >= 8;
}

// Login button click
document.getElementById('loginButton').addEventListener('click', function () {
  // const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const username = document.getElementById('username').value.trim();  
  const passwordError = document.getElementById('passwordError');
  const userData = sessionStorage.getItem("user");
    // No user in session → redirect
  if (!userData) {
    passwordError.textContent = "Please sign in first!";
    setTimeout(() => window.location.href = "../sign/signin.html", 2000);
    return;
  }

  // Parse back into User
  const parsed = JSON.parse(userData);
  const user = Object.assign(new User(), parsed);
    console.log("Parsed:", parsed);

  // Basic checks
  if (!email || !password) {
    passwordError.textContent = "Enter all fields";
    return;
  }
  if (!isValidEmail(email)) {
    passwordError.textContent = "Invalid email address";
    return;
  }
  if (!isValidPassword(password)) {
    passwordError.textContent = "Password must be at least 8 characters";
    return;
  }
      // (firstName, lastName, username, email,password)
  // ✅ Compare stored credentials
  if (user.password === password && user.username === username) {
    // Success
    // document.getElementById("welcomeMessage").textContent = user.greet();
    // document.getElementById("details").textContent =
    //   `Name: ${user.fullName()}, Birth Year: ${user.birthYear}, Email: ${user.email}`;

    passwordError.textContent = "Login successful!";

    setTimeout(() => {
      window.location.href = "../home/home.html";
    }, 2000);
  } else {
    // Failure
    passwordError.textContent = "Invalid email or password!";
    passwordError.style.color = "red";
  }
});
