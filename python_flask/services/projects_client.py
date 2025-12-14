import requests

ASP_URL = "http://localhost:5188/api/Project/GetAll"

def get_all_projects():
    try:
        response = requests.post(ASP_URL, timeout=4)
        response.raise_for_status()
        json_data = response.json()

        # VERY IMPORTANT: access "data"
        projects = json_data.get("data", [])
        return projects
    except Exception as e:
        print("Error reading ASP.NET:", e)
        return []
