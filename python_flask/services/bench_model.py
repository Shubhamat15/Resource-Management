# services/bench_model.py

def calculate_bench_probability(skill, experience):
    """
    Simple rule-based bench probability.
    Returns float between 0 and 1 (rounded to 2 decimals).
    """
    if skill is None:
        skill = ""

    skill = str(skill).lower().strip()
    try:
        exp = float(experience)
    except Exception:
        exp = 0.0

    # base probability
    prob = 0.50

    # experience factor
    if exp < 1:
        prob += 0.30
    elif exp < 2:
        prob += 0.15
    elif exp<=4:
        prob-=0.10
    elif exp >= 5:
        prob -= 0.20

    # skill factor: treat some skills as 'rare' (reduces bench chance)
    rare_skills = {"c#","sql","react", "rust", "cybersecurity", "ai", "ml", "data engineering", "spark","genai"}
    # normalize skill name (simple)
    is_rare = any(rs in skill for rs in rare_skills)

    if is_rare:
        prob -= 0.15
    else:
        prob += 0.05

    # clamp
    prob = max(0.0, min(1.0, prob))
    return str(int(prob*100))+"%" 
