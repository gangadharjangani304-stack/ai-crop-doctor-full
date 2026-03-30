from fastapi import FastAPI, UploadFile, File
import uvicorn
from inference import predict_disease

app = FastAPI(title="AI Crop Doctor API")

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # Read the image sent by Node.js
    contents = await file.read()
    
    # Process image and get prediction
    result = predict_disease(contents)
    
    return result

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)