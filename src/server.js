// const express = require("express");
// const fetch = require("node-fetch");

// const app = express();
// const port = 5000;

// const API_KEY = "19be7e442f37458386c8cfcd9e2bd089";

// app.get("/api/news", async (req, res) => {
//   const { query = "", category = "general" } = req.query;

//   try {
//     const response = await fetch(
//       `https://newsapi.org/v2/top-headlines?category=${category}&q=${query}&apiKey=${API_KEY}`
//     );
//     const data = await response.json();
//     console.log(data); // Log the response for debugging

//     if (data.status === "ok") {
//       res.json(data.articles);
//     } else {
//       res.status(400).json({ message: "No news found" });
//     }
//   } catch (error) {
//     console.error("Error fetching news:", error); // Log any errors
//     res.status(500).json({ message: "Failed to fetch news" });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running on http://localhost:${port}`);
// });

// const cors = require("cors");
// app.use(cors());

// let scores = [];

// app.post("/api/saveScore", (req, res) => {
//   const { name, points } = req.body;
//   scores.push({ name, points });
//   scores.sort((a, b) => b.points - a.points); // Sort by points, descending
//   res.status(200).send({ message: "Score saved successfully!" });
// });

// app.get("/api/leaderboard", (req, res) => {
//   res.status(200).json(scores);
// });

// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });
// server.js
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/api/news", async (req, res) => {
  const { category = "general", query = "" } = req.query;
  const NEWS_API_KEY = "19be7e442f37458386c8cfcd9e2bd089";

  try {
    const response = await axios.get(`https://newsapi.org/v2/top-headlines`, {
      params: {
        category,
        q: query,
        country: "us",
        apiKey: NEWS_API_KEY,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error("News API error:", error);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
