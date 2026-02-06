const form = document.getElementById("qrForm");
const qrResult = document.getElementById("qr-result");
const qrcodeDiv = document.getElementById("qrcode");
const downloadBtn = document.getElementById("downloadBtn");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("full_name").value.trim();
    const idNo = document.getElementById("id_no").value.trim();
    const course = document.getElementById("course").value.trim();

    // Validate ID format
    const idPattern = /^\d{2}-\d{4}-\d{6}$/;
    if (!idPattern.test(idNo)) {
        alert("ID format must be 00-0000-000000");
        return;
    }

    // Clear previous QR
    qrcodeDiv.innerHTML = "";

    // QR data
    const qrData =
`AMS-UI
Name: ${fullName}
ID: ${idNo}
Course: ${course}`;

    // Generate QR
    new QRCode(qrcodeDiv, {
        text: qrData,
        width: 200,
        height: 200,
        correctLevel: QRCode.CorrectLevel.H
    });

    // Show QR section
    qrResult.style.display = "block";

    // Enable download
    setTimeout(() => {
        const canvas = qrcodeDiv.querySelector("canvas");
        if (canvas) {
            downloadBtn.href = canvas.toDataURL("image/png");
        }
    }, 100);
});
