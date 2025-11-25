const express = require('express');
const path = require('path');
const cors = require('cors'); // for API's

const app = express();
const PORT = process.env.PORT || 3000;

// -[ Middleware ]-
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// -[ Serve static files (CSS, JS, images, etc.) ]-
app.use(express.static(path.join(__dirname, 'public')));

// -[ Routes ]-
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', '/homepage.html'));
});



// app.get('/about', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'about.html'));
// });

// app.get('/music', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'music.html'));
// });

// app.get('/shows', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'shows.html'));
// });

// app.get('/contact', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'contact.html'));
// });


// // API endpoint for contact form submission
// app.post('/api/contact', (req, res) => {
//   const { name, email, message } = req.body;

//   // TODO: Add email sending logic or database storage
//   console.log('Contact form submission:', { name, email, message });

//   res.json({ success: true, message: 'Message received!' });
// });

// // 404 handler
// app.use((req, res) => {
//   res.status(404).send('Page not found');
// });

// // Error handler
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('Something went wrong!');
// });



// -[ Start server ]- 
app.listen(PORT, () => {
  console.log(`Band website server running on http://localhost:${PORT}`);
});
