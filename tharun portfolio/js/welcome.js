// welcome.js

window.onload = function () {
    // Clear previous authentication data for fresh testing
    localStorage.clear();
};

function goToAuth() {
    window.location.href = "auth.html";
}
