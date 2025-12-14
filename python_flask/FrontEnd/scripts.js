const API_BASE = "http://localhost:5001";   // Update if needed

// ---------------- Bench Prediction ----------------
async function calculateBench() {

    let skill = document.getElementById("skill").value;
    let experience = document.getElementById("experience").value;

    let res = await fetch(`${API_BASE}/bench-probability`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skill, experience })
    });

    let data = await res.json();

    let div = document.getElementById("benchResult");
    div.classList.remove("d-none");
    div.innerHTML = `<b>Predicted Bench Probability: </b> ${data.bench_probability}`;
}




