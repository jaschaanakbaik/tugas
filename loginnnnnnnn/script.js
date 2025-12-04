function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const alertBox = document.getElementById("alert");

    if (user === "L" && pass === "1") {
        alertSuccess("Login berhasil!");
        redirect("../cvcanva/cvcanva.html");

    } else if (user === "L" && pass === "12") {
        alertSuccess("Login berhasil!");
        redirect("../portoblue/porto.html");

    } else if (user === "L" && pass === "123") {
        alertSuccess("Login berhasil!");
        redirect("https://github.com/jaschaanakbaik");

    } else {
        alertError("Eitss! ada yang salah");
    }
}

function alertSuccess(msg) {
    const alertBox = document.getElementById("alert");
    alertBox.style.display = "block";
    alertBox.className = "alert success";
    alertBox.textContent = msg;
}

function alertError(msg) {
    const alertBox = document.getElementById("alert");
    alertBox.style.display = "block";
    alertBox.className = "alert error";
    alertBox.textContent = msg;
}

function redirect(url) {
    setTimeout(() => {
        window.location.href = url;
    }, 400);
}

function toggleDarkMode() {
    const body = document.body;
    const btn = document.querySelector('.toggle-btn');

    body.classList.toggle('dark');
    btn.textContent = body.classList.contains('dark') ? "Light Mode" : "Dark Mode";
}
