
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function checkURL(url) {
    let score = 0;
    let reasons = [];

    let data;

    try {
        data = new URL(url);
    } catch {
        return {
            score: 100,
            status: "Invalid URL",
            reasons: ["Invalid website address"]
        };
    }

    if (!["http:", "https:"].includes(data.protocol)) {
        return {
            score: 100,
            status: "Invalid URL",
            reasons: ["Only HTTP and HTTPS URLs are allowed"]
        };
    }

    let host = data.hostname.toLowerCase();

    if (data.protocol !== "https:") {
        score += 20;
        reasons.push("Website does not use HTTPS");
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
        score += 25;
        reasons.push("Website uses an IP address");
    }

    let keywords = [
        "login", "verify", "bank",
        "password", "secure", "update",
        "account", "free", "confirm"
    ];

    keywords.forEach(word => {
        if (url.toLowerCase().includes(word)) {
            score += 10;
            reasons.push("Suspicious keyword: " + word);
        }
    });

    if (url.length > 75) {
        score += 15;
        reasons.push("Unusually long URL");
    }

    if (url.includes("@")) {
        score += 20;
        reasons.push("URL contains @ symbol");
    }

    if (host.split(".").length > 3) {
        score += 15;
        reasons.push("Too many subdomains");
    }

    if (host.includes("-")) {
        score += 10;
        reasons.push("Domain contains a hyphen");
    }

    score = Math.min(score, 100);

    let status;

    if (score >= 50) {
        status = "High Risk";
    } else if (score >= 25) {
        status = "Suspicious";
    } else {
        status = "Low Risk";
    }

    if (reasons.length === 0) {
        reasons.push("No suspicious patterns detected");
    }

    return { score, status, reasons };
}

app.post("/analyze", (req, res) => {
    const { url } = req.body;

    if (typeof url !== "string" || !url.trim()) {
        return res.status(400).json({
            error: "Please enter a URL"
        });
    }

    const result = checkURL(url.trim());
    res.json(result);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
