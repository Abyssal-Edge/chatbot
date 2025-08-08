# 💧 Water Safety Prediction Chatbot

A web-based chatbot that predicts water safety using an IBM Watson Machine Learning model (AutoAI deployment). Built for SDG 6: Clean Water and Sanitation.

## Features
- Chat-like interface for water safety prediction
- User inputs: pH, Turbidity (NTU), TDS (ppm), Temperature (°C)
- Calls IBM Watson ML endpoint for predictions
- Clean, responsive UI (TailwindCSS via CDN)
- Hostable as a static site (Netlify, Vercel, etc.)

## Setup
1. **Insert your IBM Cloud API key**
   - Open `script.js`
   - Replace `<API_KEY>` with your actual API key

2. **Deploy**
   - Upload all files (`index.html`, `style.css`, `script.js`, `README.md`) to your static hosting provider

## Usage
1. Open the site in your browser
2. Type `check water` to start
3. Enter values as: `pH, turbidity, TDS, temperature` (e.g., `7.2, 2.1, 450, 25.5`)
4. The bot will reply with the prediction: **Safe** or **Unsafe**

## API Endpoint
- `https://au-syd.ml.cloud.ibm.com/ml/v4/deployments/9c6fa656-c475-4b2f-8324-fdfcc01023c4/predictions?version=2021-05-01`
- Auth: Bearer token (API key)
- Payload:
  ```json
  {
    "input_data": [
      {
        "fields": ["pH", "Turbidity_NTU", "TDS_ppm", "Temperature_C"],
        "values": [[7.2, 2.1, 450, 25.5]]
      }
    ]
  }
  ```

## Notes
- Error handling for malformed input and API failures is included.
- No backend/server required.
- For production, secure your API key appropriately.
