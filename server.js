// server.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/submit', (req, res) => {
  const { fullname, email, gender, course, interests, message } = req.body;

  res.send(`
    <html>
      <head>
        <title>Form Submission Result</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; background: #f9f9f9; }
          .card { background: white; padding: 20px; border-radius: 8px; max-width: 500px; margin: auto; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          h1 { color: #333; }
          p { margin: 8px 0; }
          .label { font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Submitted Data</h1>
          <p><span class="label">Full Name:</span> ${fullname}</p>
          <p><span class="label">Email:</span> ${email}</p>
          <p><span class="label">Gender:</span> ${gender}</p>
          <p><span class="label">Course:</span> ${course}</p>
          <p><span class="label">Interests:</span> ${
            Array.isArray(interests) ? interests.join(', ') : interests
          }</p>
          <p><span class="label">Message:</span> ${message}</p>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
