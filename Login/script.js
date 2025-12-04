function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const alertBox = document.getElementById("alert");


    if (user === "L" && pass === "1") {

        alertBox.style.display = "block";
        alertBox.className = "alert success";
        alertBox.textContent = "Login berhasil!";


        setTimeout(() => {
            window.location.href = "../cvcanva/cvcanva.html";
        }, 300);
    } else if (user === "L" && pass === "12") {
        alertBox.style.display = "block";
        alertBox.className = "alert success";
        alertBox.textContent = "Login berhasil!";

      
        setTimeout(() => {
            window.location.href = "../portoblue/porto.html";
        }, 300);
    }  else if (user === "L" && pass === "123") {
        alertBox.style.display = "block";
        alertBox.className = "alert success";
        alertBox.textContent = "Login berhasil!";

      
        setTimeout(() => {
            window.location.href = "https://github.com/jaschaanakbaik";
        }, 300);
    }
    else {
        alertBox.style.display = "block";
        alertBox.className = "alert error";
        alertBox.textContent = "Eitss! ada yang salah";
    }
}
function toggleDarkMode() {
    const body = document.body;
    const btn = document.querySelector('.toggle-btn');
    body.classList.toggle('dark');


    if (body.classList.contains('dark')) {
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }
}