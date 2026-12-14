
function showHistory() {
    const history = JSON.parse(localStorage.getItem("scanHistory")) || [];
    const list = document.getElementById("history");

    list.innerHTML = "";

    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.url + " — " + item.status;
        list.appendChild(li);
    });
}

async function scanURL() {
    const url = document.getElementById("urlInput").value.trim();

    if (!url) {
        alert("Please enter a website URL");
        return;
    }

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url: url })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.error);
            return;
        }

        document.getElementById("result").classList.remove("hidden");
        document.getElementById("score").textContent = data.score + "/100";

        const status = document.getElementById("status");
        status.textContent = data.status;
        status.className = "";

        if (data.score >= 50) {
            status.classList.add("high");
        } else if (data.score >= 25) {
            status.classList.add("medium");
        } else {
            status.classList.add("low");
        }

        const reasons = document.getElementById("reasons");
        reasons.innerHTML = "";

        data.reasons.forEach(reason => {
            const li = document.createElement("li");
            li.textContent = reason;
            reasons.appendChild(li);
        });

        let history = JSON.parse(localStorage.getItem("scanHistory")) || [];

        history.unshift({
            url: url,
            status: data.status
        });

        history = history.slice(0, 5);

        localStorage.setItem("scanHistory", JSON.stringify(history));

        showHistory();

    } catch (error) {
        alert("Could not connect to the server");
    }
}

showHistory();
