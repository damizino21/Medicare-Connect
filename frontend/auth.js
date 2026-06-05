// ============================================================
//  MediCare Connect — Auth System
//  Handles: signup, login, logout, session checks
// ============================================================

const AUTH_KEY = "medicare_users";
const SESSION_KEY = "medicare_session";

// ---------- Helpers ----------

function getUsers() {
  return JSON.parse(localStorage.getItem(AUTH_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

function setSession(user) {
  const sessionData = {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    loginTime: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
}

// ---------- Public API ----------

/** Returns the logged-in user object, or null */
function getCurrentUser() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

/** Register a new user. Returns { success, message } */
function signUp({ fullName, email, phone, password }) {
  const users = getUsers();

  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: "An account with this email already exists." };
  }

  if (password.length < 6) {
    return { success: false, message: "Password must be at least 6 characters." };
  }

  const newUser = {
    id: "usr_" + Date.now(),
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    phone: phone.trim(),
    // NOTE: In production, NEVER store plain-text passwords.
    // Use bcrypt on a backend. This is localStorage-only for coursework.
    password,
    createdAt: new Date().toISOString(),
    appointments: [],
  };

  users.push(newUser);
  saveUsers(users);
  setSession(newUser);
  return { success: true, message: "Account created successfully!" };
}

/** Login an existing user. Returns { success, message } */
function login({ email, password }) {
  const users = getUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return { success: false, message: "Invalid email or password." };
  }

  setSession(user);
  return { success: true, message: "Login successful!", user };
}

/** Log out the current user */
function logout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "login.html";
}

/** Redirect to login if not authenticated (call on protected pages) */
function requireAuth() {
  if (!getCurrentUser()) {
    window.location.href = "login.html";
  }
}

/** Update the navbar to show user's name or login button */
function updateNavAuth() {
  const user = getCurrentUser();
  const navAuthEl = document.getElementById("nav-auth");
  if (!navAuthEl) return;

  if (user) {
    navAuthEl.innerHTML = `
      <div class="nav-user">
        <div class="nav-avatar">${user.fullName.charAt(0).toUpperCase()}</div>
        <span class="nav-username">${user.fullName.split(" ")[0]}</span>
        <button class="btn-logout" onclick="logout()">Logout</button>
      </div>
    `;
  } else {
    navAuthEl.innerHTML = `
  <a href="login.html" class="btn-login">Login</a>
`;
  }
}