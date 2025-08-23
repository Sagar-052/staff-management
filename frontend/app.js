const API_URL = "http://localhost:3000/api";
let token = localStorage.getItem("token") || null;
let role = localStorage.getItem("role") || null;

// Register
async function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("regRole").value;

  const res = await fetch(`${API_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role })
  });
  const data = await res.json();
  document.getElementById("authMessage").textContent = data.message;
}

// Login
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${API_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();

  if (data.success) {
    token = data.token;
    role = data.user.role;
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);

    document.getElementById("authSection").style.display = "none";
    if (role === "staff") {
      document.getElementById("staffSection").style.display = "block";
      loadMyLeaves();
    } else {
      document.getElementById("adminSection").style.display = "block";
      loadAllLeaves();
    }
  } else {
    document.getElementById("authMessage").textContent = data.message;
  }
}

// Staff: Apply Leave
async function applyLeave(event) {
  event.preventDefault();
  const leaveType = document.getElementById("leaveType").value;
  const fromDate = document.getElementById("fromDate").value;
  const toDate = document.getElementById("toDate").value;
  const reason = document.getElementById("reason").value;

  const res = await fetch(`${API_URL}/leaves/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ leaveType, fromDate, toDate, reason })
  });
  const data = await res.json();
  loadMyLeaves();
}

// Staff: Load My Leaves
async function loadMyLeaves() {
  const res = await fetch(`${API_URL}/leaves/my-leaves`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  const tbody = document.querySelector("#myLeavesTable tbody");
  tbody.innerHTML = "";
  data.forEach(l => {
    tbody.innerHTML += `<tr>
      <td>${l.leaveType}</td>
      <td>${new Date(l.fromDate).toLocaleDateString()}</td>
      <td>${new Date(l.toDate).toLocaleDateString()}</td>
      <td>${l.reason}</td>
      <td>${l.status}</td>
    </tr>`;
  });
}

// Admin: Load All Leaves
async function loadAllLeaves() {
  const res = await fetch(`${API_URL}/leaves/all`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  const tbody = document.querySelector("#allLeavesTable tbody");
  tbody.innerHTML = "";
  data.forEach(l => {
    tbody.innerHTML += `<tr>
      <td>${l.user.name}</td>
      <td>${l.leaveType}</td>
      <td>${new Date(l.fromDate).toLocaleDateString()}</td>
      <td>${new Date(l.toDate).toLocaleDateString()}</td>
      <td>${l.reason}</td>
      <td>${l.status}</td>
      <td>
        <button onclick="updateLeave('${l._id}','Approved')">Approve</button>
        <button onclick="updateLeave('${l._id}','Rejected')">Reject</button>
      </td>
    </tr>`;
  });
}

// Admin: Approve/Reject
async function updateLeave(id, status) {
  await fetch(`${API_URL}/leaves/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status })
  });
  loadAllLeaves();
}

// Logout
function logout() {
  token = null;
  role = null;
  localStorage.clear();
  document.getElementById("authSection").style.display = "block";
  document.getElementById("staffSection").style.display = "none";
  document.getElementById("adminSection").style.display = "none";
}
