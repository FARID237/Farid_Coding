function analyzePassword() {
    let p = document.getElementById("passwordInput").value;
    let score = 0;

    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;

    let result = "";

    if (score <= 1) result = "WEAK ❌";
    else if (score === 2) result = "MEDIUM ⚠️";
    else result = "STRONG 🔐";

    document.getElementById("passwordResult").innerText = result;
}

function scanSystem() {
    let threats = [
        "No threats detected",
        "Suspicious login attempt blocked",
        "Firewall active - intrusion prevented",
        "Malware signature found and removed"
    ];

    let result = threats[Math.floor(Math.random() * threats.length)];

    document.getElementById("threatResult").innerText = result;

    addLog("SYSTEM SCAN: " + result);
}

function riskCheck() {
    let levels = ["LOW", "MEDIUM", "HIGH"];
    let level = levels[Math.floor(Math.random() * levels.length)];

    document.getElementById("riskLevel").innerText = "Risk Level: " + level;

    addLog("RISK ANALYSIS: " + level);
}

/* LIVE LOG SYSTEM */
function addLog(message) {
    let logBox = document.getElementById("logBox");

    let time = new Date().toLocaleTimeString();

    logBox.innerHTML += "[" + time + "] " + message + "<br>";

    logBox.scrollTop = logBox.scrollHeight;
}

/* AUTO LIVE ACTIVITY */
setInterval(() => {
    let events = [
        "User login attempt",
        "Port scan detected",
        "System heartbeat OK",
        "Firewall check passed",
        "Encrypted traffic detected"
    ];

    let event = events[Math.floor(Math.random() * events.length)];

    addLog("AUTO: " + event);
}, 4000);