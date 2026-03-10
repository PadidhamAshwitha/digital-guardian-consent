function sendOTP() {
    alert("OTP sent to registered Email/Mobile");
}

function verifyOTP() {
    alert("OTP verified successfully");
}

function approveConsent() {
    document.getElementById("statusBox").innerHTML = `
        <h2>Status</h2>
        <p style="color:green;"><strong>Consent Approved</strong></p>
        <p>Consent recorded securely.</p>
    `;
}

function denyConsent() {
    document.getElementById("statusBox").innerHTML = `
        <h2>Status</h2>
        <p style="color:red;"><strong>Consent Denied</strong></p>
        <p>Procedure authorization rejected.</p>
    `;
}
