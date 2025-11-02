console.log("Starting server...");

const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const dataFile = path.join(__dirname, 'data.txt');

// ✅ Route to save user data to same text file
app.post('/save', (req, res) => {
  const { name, relation } = req.body;

  if (!name || !relation) {
    return res.status(400).send('Please fill both fields!');
  }

  // Read existing data for serial numbers
  let existingData = '';
  if (fs.existsSync(dataFile)) {
    existingData = fs.readFileSync(dataFile, 'utf8');
  }

  const lines = existingData.trim() ? existingData.trim().split('\n') : [];
  const serialNumber = lines.length + 1;
  const newEntry = `${serialNumber}. Name: ${name}, Relation: ${relation}\n`;

  fs.appendFileSync(dataFile, newEntry, 'utf8');

  // Redirect to Google Drive link after saving
  res.redirect('https://drive.google.com/drive/folders/1X4SusRcpu0lFZzy9sVD8UYdB7mWG5Goa');
});

// ✅ Route to serve data as JSON (for view page)
app.get('/getData', (req, res) => {
  if (!fs.existsSync(dataFile)) {
    return res.json([]);
  }

  const data = fs.readFileSync(dataFile, 'utf8').trim();
  const entries = data ? data.split('\n').map(line => line.trim()) : [];
  res.json(entries);
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
