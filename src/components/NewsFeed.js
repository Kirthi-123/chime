// import React, { useState, useEffect } from "react";
// import "./NewsFeed.css";

// const API_KEY = "19be7e442f37458386c8cfcd9e2bd089"; // Replace with your actual NewsAPI key

// function NewsFeed() {
//   const [query, setQuery] = useState("");
//   const [category, setCategory] = useState("general");
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchNews = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const response = await fetch(
//           `http://localhost:5000/api/news?category=${category}&query=${query}`
//         );
//         const data = await response.json();
//         console.log(data); // Log the response for debugging
//         if (data.articles && data.articles.length > 0) {
//           setArticles(data.articles);
//         } else {
//           setError("No news found.");
//         }
//       } catch (err) {
//         setError("Failed to fetch news.");
//       }
//       setLoading(false);
//     };
//     // const fetchNews = async () => {
//     //   setLoading(true);
//     //   try {
//     //     const response = await fetch("http://localhost:5000/api/news"); // No parameters
//     //     const data = await response.json();
//     //     if (data.articles.length > 0) {
//     //       setNews(data.articles);
//     //     } else {
//     //       setNews([]);
//     //     }
//     //   } catch (error) {
//     //     console.error("Error fetching news:", error);
//     //     setNews([]);
//     //   } finally {
//     //     setLoading(false);
//     //   }
//     // };

//     fetchNews();
//   }, [category, query]);

//   const handleSearchChange = (e) => {
//     setQuery(e.target.value);
//   };

//   const handleCategoryChange = (e) => {
//     setCategory(e.target.value);
//   };

//   return (
//     <div className="news-feed-container">
//       <div className="news-feed-header">
//         <input
//           type="text"
//           placeholder="Search news..."
//           value={query}
//           onChange={handleSearchChange}
//           className="search-input"
//         />
//         <select
//           value={category}
//           onChange={handleCategoryChange}
//           className="category-select"
//         >
//           <option value="general">General</option>
//           <option value="technology">Tech</option>
//           <option value="health">Health</option>
//           <option value="sports">Sports</option>
//         </select>
//       </div>

//       {loading ? (
//         <div className="loading">Loading...</div>
//       ) : error ? (
//         <div className="error-message">{error}</div>
//       ) : articles.length === 0 ? (
//         <div className="no-news">No news found.</div>
//       ) : (
//         <div className="articles">
//           {articles.map((article, index) => (
//             <div key={index} className="article-card">
//               <h3>{article.title}</h3>
//               <p>{article.description}</p>
//               <a href={article.url} target="_blank" rel="noopener noreferrer">
//                 Read more
//               </a>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default NewsFeed;
import React, { useState, useEffect } from "react";
import "./NewsFeed.css";

function NewsFeed() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("general");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Mock news data
  const mockNewsData = {
    general: [
      {
        title: "Global Climate Summit Reaches Historic Agreement",
        description:
          "World leaders have agreed on unprecedented carbon reduction targets at the latest climate conference.",
        url: "https://example.com/climate-summit",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-15T08:30:00Z",
        source: { name: "World News" },
      },
      {
        title: "New Economic Policy Boosts Market Performance",
        description:
          "Stock markets responded positively to the announcement of new economic incentives.",
        url: "https://example.com/economic-policy",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-17T14:15:00Z",
        source: { name: "Financial Times" },
      },
      {
        title: "Historic Peace Agreement Signed in Middle East",
        description:
          "After decades of conflict, regional powers have signed a comprehensive peace treaty.",
        url: "https://example.com/peace-agreement",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-16T10:45:00Z",
        source: { name: "Global Affairs" },
      },
    ],
    technology: [
      {
        title: "New Breakthrough in Quantum Computing",
        description:
          "Scientists have achieved quantum supremacy with a new 1000-qubit processor.",
        url: "https://example.com/quantum-computing",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-17T09:20:00Z",
        source: { name: "Tech Innovate" },
      },
      {
        title: "AI System Passes Medical Licensing Exam",
        description:
          "A new artificial intelligence system has successfully passed the medical board certification exam.",
        url: "https://example.com/ai-medical",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-16T11:30:00Z",
        source: { name: "MedTech Daily" },
      },
      {
        title: "Solar Energy Efficiency Record Broken",
        description:
          "Researchers have developed a solar panel with unprecedented 45% efficiency rating.",
        url: "https://example.com/solar-breakthrough",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-15T16:45:00Z",
        source: { name: "Clean Energy Report" },
      },
    ],
    health: [
      {
        title: "New Treatment Shows Promise for Alzheimer's",
        description:
          "Clinical trials reveal significant cognitive improvements in patients using the new drug.",
        url: "https://example.com/alzheimers-treatment",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-17T08:45:00Z",
        source: { name: "Health Sciences Journal" },
      },
      {
        title: "Global Vaccination Campaign Reaches Milestone",
        description:
          "International health organizations announce 90% global vaccination coverage achievement.",
        url: "https://example.com/vaccination-milestone",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-16T13:20:00Z",
        source: { name: "World Health News" },
      },
      {
        title: "Study Links Gut Microbiome to Mental Health",
        description:
          "Researchers discover strong correlation between gut bacteria and depression treatment outcomes.",
        url: "https://example.com/gut-mental-health",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-15T11:10:00Z",
        source: { name: "Medical Research Today" },
      },
    ],
    sports: [
      {
        title: "Underdog Team Wins World Championship",
        description:
          "In a stunning upset, the underdog team defeated the reigning champions in the final match.",
        url: "https://example.com/world-championship",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-17T19:30:00Z",
        source: { name: "Sports Chronicle" },
      },
      {
        title: "Olympic Athlete Breaks 20-Year-Old Record",
        description:
          "During qualification rounds, the athlete surpassed a record that had stood for two decades.",
        url: "https://example.com/olympic-record",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-16T15:45:00Z",
        source: { name: "Olympic News Network" },
      },
      {
        title: "Major League Announces Expansion Teams",
        description:
          "Two new cities will join the league in the upcoming season, bringing the total to 32 teams.",
        url: "https://example.com/league-expansion",
        urlToImage: "/api/placeholder/300/200",
        publishedAt: "2025-04-15T14:20:00Z",
        source: { name: "League Insider" },
      },
    ],
  };

  useEffect(() => {
    // Simulate API call with mock data
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      try {
        // Filter the mock data based on category
        let filteredArticles = mockNewsData[category] || [];

        // If there's a search query, filter by that too
        if (query.trim() !== "") {
          const searchTerm = query.toLowerCase();
          filteredArticles = filteredArticles.filter(
            (article) =>
              article.title.toLowerCase().includes(searchTerm) ||
              (article.description &&
                article.description.toLowerCase().includes(searchTerm))
          );
        }

        setArticles(filteredArticles);
        if (filteredArticles.length === 0) {
          setError("No news found matching your criteria.");
        } else {
          setError("");
        }
      } catch (err) {
        console.error("Error with mock data:", err);
        setError("An error occurred while fetching news.");
        setArticles([]);
      } finally {
        setLoading(false);
      }
    }, 500); // 500ms delay to simulate network request
  }, [category, query]);

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  return (
    <div className="news-feed-container">
      <div className="news-feed-header">
        <h1>News Feed</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Search news..."
            value={query}
            onChange={handleSearchChange}
            className="search-input"
          />
          <select
            value={category}
            onChange={handleCategoryChange}
            className="category-select"
          >
            <option value="general">General</option>
            <option value="technology">Technology</option>
            <option value="health">Health</option>
            <option value="sports">Sports</option>
          </select>
        </div>
      </div>

      {loading && <div className="loading">Loading...</div>}

      {!loading && error && <div className="error-message">{error}</div>}

      {!loading && !error && articles.length > 0 && (
        <div className="articles">
          {articles.map((article, index) => (
            <div key={index} className="article-card">
              {article.urlToImage && (
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  className="article-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              )}
              <div className="article-content">
                <h3 className="article-title">{article.title}</h3>
                <p className="article-description">
                  {article.description || "No description available."}
                </p>
                <div className="article-meta">
                  {article.source?.name && (
                    <span className="article-source">
                      {article.source.name}
                    </span>
                  )}
                  {article.publishedAt && (
                    <span className="article-date">
                      {new Date(article.publishedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="read-more"
                >
                  Read more
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="no-news">
          No news articles found. Try a different search or category.
        </div>
      )}

      <div className="demo-notice">
        <p>This is showing mock data for demonstration purposes.</p>
      </div>
    </div>
  );
}

export default NewsFeed;
