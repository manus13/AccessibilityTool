import pandas as pd
from sklearn.tree import DecisionTreeRegressor
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import joblib

# Load CSV
df = pd.read_csv("ml/priority_dataset.csv")

# Features and target
X = df[['rule_id', 'severity', 'wcag_level']]
y = df['priority_score']
node_counts = df[['node_count']]  # numeric column

# OneHot encode categorical
encoder = OneHotEncoder(handle_unknown='ignore')
X_encoded = encoder.fit_transform(X)

# Combine with numeric
import numpy as np
X_combined = np.hstack([X_encoded.toarray(), node_counts.values])

# Train model
model = DecisionTreeRegressor()
model.fit(X_combined, y)

# Save
joblib.dump(model, "ml/wcag_priority_model.pkl")
joblib.dump(encoder, "ml/priority_encoder.pkl")
print("Model and encoder saved successfully.")
