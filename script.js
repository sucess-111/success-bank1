function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // simple check (demo only)
  if (username === "user" && password === "1234") {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid login details");
  }
}

function logout() {
  window.location.href = "index.html";
}