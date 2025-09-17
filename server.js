const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory artisan list
let artisans = [
  { name: 'Artisan A', product: 'Handmade Pottery', img: 'https://via.placeholder.com/300', desc: 'Beautiful pottery made with local clay.' },
  { name: 'Artisan B', product: 'Traditional Painting', img: 'https://via.placeholder.com/300', desc: 'Colorful artwork inspired by local traditions.' },
  { name: 'Artisan C', product: 'Handwoven Scarf', img: 'https://via.placeholder.com/300', desc: 'Warm scarf made with organic cotton.' }
];

// Get artisans
app.get('/api/artisans', (req, res) => {
  res.json(artisans);
});

// Add new artisan
app.post('/api/artisans', (req, res) => {
  const { name, product, img } = req.body;
  const desc = `This ${product} is crafted with care and passion.`; // AI-like auto description
  const newArtisan = { name, product, img, desc };
  artisans.push(newArtisan);
  res.json(newArtisan);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
