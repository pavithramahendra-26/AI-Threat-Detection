function analyzeText() {

    let text = document.getElementById("userInput").value.toLowerCase();
    let riskScore = 0;
    let reasons = [];

    let output = document.getElementById("output");

    if(text.trim() === "") {
        output.className = "result danger";
        output.innerHTML = "⚠ Please enter some text to analyze.";
        return;
    }

    // Suspicious domains
    let suspiciousDomains = [".xyz", ".ru", ".top", ".biz", ".info"];
    suspiciousDomains.forEach(domain => {
        if(text.includes(domain)) {
            riskScore += 40;
            reasons.push("Suspicious domain detected (" + domain + ")");
        }
    });

    // Link detection
    if(text.includes("http") || text.includes("www")) {
        riskScore += 25;
        reasons.push("Contains external link");
    }

    // Banking keywords
    let brands = ["sbi", "hdfc", "icici", "atm", "kyc", "credit card", "bank"];
    brands.forEach(word => {
        if(text.includes(word)) {
            riskScore += 15;
            reasons.push("Banking-related keyword detected (" + word + ")");
        }
    });

    // Urgency words
    let urgencyWords = ["urgent", "immediately", "blocked", "suspended", "today", "now"];
    urgencyWords.forEach(word => {
        if(text.includes(word)) {
            riskScore += 15;
            reasons.push("Urgency word used (" + word + ")");
        }
    });

    // Money bait
    if(text.match(/₹|\$|refund|lottery|winner|earn|cashback|income/)) {
        riskScore += 25;
        reasons.push("Money-related bait detected");
    }

    // Final Decision
    if(riskScore >= 50) {
        output.className = "result danger";
        output.innerHTML = `
            🚨 DANGER – Likely Scam<br><br>
            <strong>Reasons:</strong><br>
            - ${reasons.join("<br> - ")}<br><br>
            Risk Score: ${riskScore}
        `;
    } 
    else {
        output.className = "result safe";
        output.innerHTML = `
            ✅ SAFE – No major suspicious patterns found.<br><br>
            <strong>Reason:</strong> Content does not contain strong scam indicators.<br>
            Risk Score: ${riskScore}
        `;
    }
}