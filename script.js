const qrcodeInput = document.getElementById("qr-code-url");
const generateButton = document.getElementById("generate-btn");
const qrContainer = document.getElementById("qrcode");

generateButton.addEventListener("click", () => {
    const value = qrcodeInput.value.trim();

    if (!value)
    {
        alert("Please enter text or a URL");
        return;
    }

    // Clear previous QR code
    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: value,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
});
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

    if (currentQRText) {
        generateQR(currentQRText);
    }
});

let currentQRText = "";

function generateQR(text) {
    qrContainer.innerHTML = "";

    const isDark = document.body.classList.contains("dark");

    new QRCode(qrContainer, {
        text: text,
        width: 200,
        height: 200,
        colorDark: isDark ? "#ffffff" : "#000000",
        colorLight: isDark ? "#121212" : "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}