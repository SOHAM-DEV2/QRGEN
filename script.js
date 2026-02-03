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
