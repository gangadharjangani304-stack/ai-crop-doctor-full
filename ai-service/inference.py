import random

def predict_disease(image_bytes):
    """
    Mock inference function. 
    Replace this with actual TensorFlow/PyTorch model logic later.
    """
    # Dummy data for the MVP
    diseases = ["Late Blight", "Early Blight", "Healthy Plant", "Powdery Mildew"]
    predicted = random.choice(diseases)
    
    return {
        "disease": predicted,
        "confidence": round(random.uniform(0.75, 0.99), 2),
        "recommendations": {
            "chemical": "Use fungicide X if severity is high.",
            "organic": "Apply Neem oil extract.",
            "preventive": "Ensure proper spacing for air circulation."
        }
    }