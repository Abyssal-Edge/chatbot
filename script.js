// Replace <API_KEY> with your actual IBM Cloud API key
const API_KEY = '<API_KEY>'; // TODO: Insert your real API key here
const ENDPOINT = 'https://au-syd.ml.cloud.ibm.com/ml/v4/deployments/9c6fa656-c475-4b2f-8324-fdfcc01023c4/predictions?version=2021-05-01';

const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

let expectingValues = false;

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.className = sender;
  msg.textContent = text;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function parseValues(input) {
  // Expecting: pH, turbidity, TDS, temperature
  const parts = input.split(',').map(s => s.trim());
  if (parts.length !== 4) return null;
  const [pH, turbidity, tds, temp] = parts.map(Number);
  if ([pH, turbidity, tds, temp].some(isNaN)) return null;
  return [pH, turbidity, tds, temp];
}

async function getPrediction(values) {
  const payload = {
    input_data: [
      {
        fields: ["pH", "Turbidity_NTU", "TDS_ppm", "Temperature_C"],
        values: [values]
      }
    ]
  };
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    // Parse prediction result (assume: data.predictions[0].values[0][0] is 'Safe' or 'Unsafe')
    const prediction = data.predictions?.[0]?.values?.[0]?.[0];
    if (!prediction) throw new Error('Malformed API response');
    return prediction;
  } catch (err) {
    throw err;
  }
}

function botPrompt(text) {
  appendMessage('bot', text);
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = userInput.value.trim();
  if (!input) return;
  appendMessage('user', input);
  userInput.value = '';

  if (!expectingValues) {
    if (/check water|water quality|predict/i.test(input)) {
      botPrompt('Please provide water values in this format: pH, turbidity, TDS, temperature (e.g., 7.2, 2.1, 450, 25.5)');
      expectingValues = true;
    } else {
      botPrompt('Say "check water" to start a prediction.');
    }
    return;
  }

  // Expecting values
  const values = parseValues(input);
  if (!values) {
    botPrompt('Invalid format. Please enter 4 numbers separated by commas (e.g., 7.2, 2.1, 450, 25.5)');
    return;
  }
  botPrompt('Checking water safety...');
  try {
    const prediction = await getPrediction(values);
    botPrompt(`Based on your input, the water is predicted to be: ${prediction}`);
  } catch (err) {
    botPrompt('Sorry, there was an error contacting the prediction service.');
  }
  expectingValues = false;
});

// Initial greeting
botPrompt('Hello! I am your water safety chatbot. Say "check water" to begin.');
