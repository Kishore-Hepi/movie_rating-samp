const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data/reviews.json");

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // Serve static files

// Serve index.html for root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Get all reviews
app.get("/api/reviews", (req, res) => {
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error reading file" });
    res.json(JSON.parse(data || "[]"));
  });
});

// Add a new review
app.post("/api/reviews", (req, res) => {
  const newReview = req.body;
  if (!newReview.movie || !newReview.rating || !newReview.review) {
    return res.status(400).json({ error: "Missing fields" });
  }

  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    const reviews = data ? JSON.parse(data) : [];
    reviews.push(newReview);

    fs.writeFile(DATA_FILE, JSON.stringify(reviews, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "Error saving review" });
      res.json({ message: "Review added successfully" });
    });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
