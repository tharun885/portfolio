function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}
function register() {
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;
    const message = document.getElementById("message");

    if (username === "" || password === "") {
        message.innerText = "Please fill all fields";
        return;
    }

    let users = getUsers();

    const userExists = users.some(user => user.username === username);

    if (userExists) {
        message.innerText = "Already registered, please login";
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    message.innerText = "Registration successful";
}
function login() {
    const username = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;
    const message = document.getElementById("message");

    let users = getUsers();

    const validUser = users.find(
        user => user.username === username && user.password === password
    );

    if (validUser) {
        // ANY valid user can access the portfolio
        window.location.href = "portfolio.html";
    } else {
        message.innerText = "Invalid credentials";
    }
}
