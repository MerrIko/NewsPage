const apiKey = "pub_aac2475c887141738627ec3f2504acd3";
const newsContainer = document.getElementById("news-container");

// Categories mapping
const categoryKeywords = {
  general: "news",
  technology: "technology",
  sports: "sports",
  entertainment: "entertainment",
  science: "science",
  business: "business",
  health: "health",
  animals: "animals",
  politics: "politics",
  memes: "memes"
};

// Local memes in imgs/ folder
const memesList = [
  "imgs/meme1.jpg",
  "imgs/meme2.jpg",
  "imgs/meme3.jpg",
  "imgs/meme4.jpg",
  "imgs/meme5.jpg",
];

function fetchNews(category) {
  if (category === "memes") {
    // Display memes in order
    newsContainer.innerHTML = memesList.map(url => `
      <div class="news-card meme-card">
        <img src="${url}" alt="meme image">
        <p>Enjoy this meme! 😂</p>
      </div>
    `).join("");
    return;
  }

  const keyword = categoryKeywords[category] || "news";
  newsContainer.innerHTML = '<p class="loading">Loading news... ⏳</p>';

  const url = `https://newsdata.io/api/1/latest?apikey=${apiKey}&q=${encodeURIComponent(keyword)}&language=en`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (!data.results || data.results.length === 0) {
        newsContainer.innerHTML = "<p>No news found 😢</p>";
        return;
      }

      newsContainer.innerHTML = data.results.slice(0, 5).map(article => `
        <div class="news-card">
          <img src="${article.image_url || 'https://via.placeholder.com/300'}" alt="news image">
          <h3>${article.title}</h3>
          <p>${article.description || ""}</p>
          <a href="${article.link}" target="_blank">Read more ↗</a>
        </div>
      `).join("");
    })
    .catch(error => {
      newsContainer.innerHTML = "<p>Failed to load news 😕</p>";
      console.error("Error fetching news:", error);
    });
}

// Load Trending news by default
fetchNews("general");
