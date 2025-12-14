from flask import Flask, request, jsonify
from flask_cors import CORS

from services.bench_model import calculate_bench_probability
from services.workday_calculator import calculate_working_days
from services.projects_client import get_all_projects

app = Flask(__name__)
CORS(app)


# --------------------------------------
# 1) Bench Prediction API
# --------------------------------------
@app.route("/bench-probability", methods=["POST"])
def bench_probability():
    data = request.get_json(force=True)

    skill = data.get("skill")
    experience = float(data.get("experience", 0))

    prob = calculate_bench_probability(skill, experience)

    return jsonify({
        "success": True,
        "bench_probability": prob
    })



@app.route("/health")
def health():
    return {"status": "running"}


if __name__ == "__main__":
    app.run(port=5001, debug=True)
