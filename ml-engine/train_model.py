import joblib

class DropoutRiskModel:
    def predict_proba(self, X):
        results = []

        for _, row in X.iterrows():
            age = row["Age"]
            distance = row["Distance_km"]
            paid_token = row["Paid_Token"]

            risk = 0.0

            # Distance contributes up to 60%
            risk += min(distance / 25, 1.0) * 0.6

            # Not paying token contributes 40%
            if paid_token == 0:
                risk += 0.4

            # Younger candidates slightly higher risk
            if age < 20:
                risk += 0.05

            risk = min(risk, 1.0)

            # Format like sklearn predict_proba
            results.append([1 - risk, risk])

        return results

model = DropoutRiskModel()

joblib.dump(model, "dropout_risk_model.pkl")

print("Model saved successfully!")
print("File: dropout_risk_model.pkl")