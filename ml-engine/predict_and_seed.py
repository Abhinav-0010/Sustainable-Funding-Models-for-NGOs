from pymongo import MongoClient

# Connect MongoDB
client = MongoClient("mongodb://127.0.0.1:27017/")

db = client["vikas_skilling"]
collection = db["candidates"]

# Clear existing records
collection.delete_many({})

def calculate_risk(age, distance_km, paid_token):
    risk = 0

    # Distance contributes up to 60 points
    risk += min(int((distance_km / 25) * 60), 60)

    # Not paying token adds 40 points
    if paid_token == 0:
        risk += 40

    # Younger candidates slightly higher risk
    if age < 20:
        risk += 5

    return min(risk, 100)

new_candidates = [
    {
        "name": "Aman Gupta",
        "skillTrack": "Digital Logistics",
        "Age": 22,
        "Distance_km": 5.2,
        "Paid_Token": 1,
        "status": "Enrolled",
        "placementFeePaid": False
    },
    {
        "name": "Priya Sharma",
        "skillTrack": "Retail Management",
        "Age": 19,
        "Distance_km": 18.5,
        "Paid_Token": 0,
        "status": "Certified",
        "placementFeePaid": False
    },
    {
        "name": "Rahul Verma",
        "skillTrack": "Database Admin",
        "Age": 25,
        "Distance_km": 2.1,
        "Paid_Token": 1,
        "status": "Placed",
        "placementFeePaid": False
    },
    {
        "name": "Neha Singh",
        "skillTrack": "Hospitality",
        "Age": 21,
        "Distance_km": 22.0,
        "Paid_Token": 0,
        "status": "Enrolled",
        "placementFeePaid": False
    },
    {
        "name": "Vikash Kumar",
        "skillTrack": "Digital Logistics",
        "Age": 24,
        "Distance_km": 8.4,
        "Paid_Token": 1,
        "status": "Placed",
        "placementFeePaid": True
    },
    {
        "name": "Anjali Das",
        "skillTrack": "Retail Management",
        "Age": 20,
        "Distance_km": 12.0,
        "Paid_Token": 1,
        "status": "Retained_3_Months",
        "placementFeePaid": True
    }
]

for cand in new_candidates:

    cand["riskScore"] = calculate_risk(
        cand["Age"],
        cand["Distance_km"],
        cand["Paid_Token"]
    )

    del cand["Age"]
    del cand["Distance_km"]
    del cand["Paid_Token"]

    collection.insert_one(cand)

print(f"Successfully seeded {len(new_candidates)} candidates.")

for candidate in collection.find():
    print(candidate["name"], "Risk:", candidate["riskScore"])