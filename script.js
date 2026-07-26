const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "🙈";
    } else {
        password.type = "password";
       
    }
});

const login = document.getElementById("Login");
login.addEventListener("submit",function(e){
    e.preventDefault();
     const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }
    window.location.href = "dashboard.html";
});
