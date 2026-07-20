const express = require('express');
const cors = require('cors');
const AWS = require('aws-sdk');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/submit', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  if (!email.includes('@')) {
    return res.status(400).json({ message: 'Please enter a valid email.' });
  }

  const lambda = new AWS.Lambda({ region: process.env.AWS_REGION || 'us-east-1' });

  const params = {
    FunctionName: process.env.LAMBDA_FUNCTION_NAME,
    Payload: JSON.stringify({ name, email, message })
  };

  lambda.invoke(params, (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Lambda invocation failed.', error: err.message });
    }

    res.json({ message: 'Request validated and sent to Lambda successfully.', data });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
