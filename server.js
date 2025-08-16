// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware: Allow only Monday–Friday, 9–17
app.use((req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = date.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // allow access
  } else {
    res.send(
      "<h1>⏰ Sorry! Our site is only available Monday–Friday, 9AM–5PM.</h1>"
    );
  }
});

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
