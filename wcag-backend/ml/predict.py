# ml/predict.py
import sys
import joblib
import numpy as np

try:
    model = joblib.load("ml/wcag_priority_model.pkl")
    encoder = joblib.load("ml/priority_encoder.pkl")
except Exception as e:
    print("ML Load Error:", str(e), file=sys.stderr)
    sys.exit(1)

# Get command-line args
try:
    rule_id = sys.argv[1]
    severity = sys.argv[2]
    level = sys.argv[3]
    count = int(sys.argv[4])
except Exception as e:
    print("ML Arg Parse Error:", str(e), file=sys.stderr)
    sys.exit(1)

try:
    # Encode categorical features
    encoded = encoder.transform([[rule_id, severity, level]])
    
    # Append numeric feature
    final_input = np.hstack([encoded.toarray(), [[count]]])  # shape: (1, N)

    # Predict
    prediction = model.predict(final_input)[0]
    print(prediction)

except Exception as e:
    print("ML Predict Error:", str(e), file=sys.stderr)
    sys.exit(1)
