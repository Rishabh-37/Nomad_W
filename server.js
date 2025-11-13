const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static site
app.use(express.static(path.join(__dirname)));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'NomadWander', version: '1.0.0' });
});

// Hidden destinations API
app.get('/api/destinations', (req, res) => {
  const destinations = [
    {
      name: 'Bhimtal Secret Waterfall',
      description: 'A lesser-known waterfall 2km off the Bhimtal road with stunning views and a peaceful vibe.',
      image: 'india-background.jpg',
      tags: ['waterfall', 'nature', 'photography', 'free']
    },
    {
      name: 'Kaladhungi Viewpoint',
      description: 'Quiet hillside viewpoint near Jim Corbett Museum. Amazing sunrise shots and birdwatching.',
      image: 'india-background.jpg',
      tags: ['viewpoint', 'sunrise', 'wildlife']
    },
    {
      name: 'Rampur Raza Library',
      description: 'Hidden architectural marvel with rare manuscripts. A perfect cultural stop on the way to hills.',
      image: 'india-background.jpg',
      tags: ['architecture', 'history', 'culture']
    },
    {
      name: 'Tiffin Top Early Hike',
      description: 'Beat the crowds with a dawn hike to Tiffin Top for panoramic views and great photography.',
      image: 'india-background.jpg',
      tags: ['hike', 'photography', 'sunrise']
    },
    {
      name: 'Tallital Budget Stay Lane',
      description: 'Pocket-friendly stays and homestays away from the rush near Tallital market area.',
      image: 'india-background.jpg',
      tags: ['budget', 'stay', 'local']
    },
    {
      name: 'Ghaziabad EV Fast Charger',
      description: 'A reliable fast-charging stop for EV travelers heading towards the hills.',
      image: 'india-background.jpg',
      tags: ['ev', 'charging', 'route-stop']
    }
  ];

  res.json(destinations);
});

// Route planning API
app.post('/api/route', (req, res) => {
  const { from, to, days, vehicle } = req.body || {};
  if (!from || !to || !days) {
    return res.status(400).json({ error: 'Missing required fields: from, to, days' });
  }

  const tripDays = Number(days) || 2;
  const hiddenSpots = Math.max(4, Math.min(20, Math.round(tripDays * 6)));
  const estimatedCost = Math.round(3500 * tripDays * (vehicle === 'SUV' ? 1.25 : vehicle === 'EV' ? 0.85 : 1.0));

  const itinerary = Array.from({ length: tripDays }).map((_, idx) => ({
    title: `Day ${idx + 1}: Scenic route planning`,
    items: [
      `Start from ${idx === 0 ? from : 'previous stop'} early morning`,
      'Explore a hidden spot en-route',
      'Lunch at a local dhaba or cafe',
      'Optional EV charging/short break',
      `Arrive near ${idx === tripDays - 1 ? to : 'next waypoint'} by evening`
    ]
  }));

  const tips = [
    { icon: 'fas fa-eye', title: 'Hidden Waterfall', text: 'Look for small trails near streams; locals can guide you to lesser-known falls.' },
    { icon: 'fas fa-utensils', title: 'Eat Local', text: 'Ask for the day’s special; it’s often fresh and affordable.' },
    { icon: 'fas fa-camera', title: 'Golden Hour', text: 'Best photos are 30 minutes after sunrise and before sunset.' },
    { icon: 'fas fa-rupee-sign', title: 'Budget Hack', text: 'Homestays off the main market are cheaper and quieter.' }
  ];

  res.json({
    from,
    to,
    days: tripDays,
    vehicle,
    summary: {
      hidden_spots: hiddenSpots,
      estimated_cost: estimatedCost
    },
    itinerary,
    tips
  });
});

// Fallback to index for non-API routes
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Basic CORS for local development (supports site on a different port)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.listen(PORT, () => {
  console.log(`NomadWander server running at http://localhost:${PORT}/`);
});