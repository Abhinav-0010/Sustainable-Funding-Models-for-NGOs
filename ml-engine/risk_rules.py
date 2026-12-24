"""Transparent, synthetic-demo support score. Not trained ML or eligibility scoring."""
import math

def calculate_support(distance_km, missed_sessions, requested_support):
    if type(distance_km) not in (int,float) or not math.isfinite(distance_km) or distance_km < 0:
        raise ValueError("Invalid distance")
    if type(missed_sessions) is not int or missed_sessions < 0 or type(requested_support) is not bool:
        raise ValueError("Invalid support factors")
    travel=min(math.floor(distance_km / 25 * 40 + 0.5),40)
    sessions=min(missed_sessions * 10,40)
    request=20 if requested_support else 0
    points=travel+sessions+request
    return {"points":points,"band":"High" if points>=65 else "Medium" if points>=35 else "Low","reasons":[travel,sessions,request]}
if __name__ == "__main__":
    print("Demo case:", calculate_support(20,3,True))
