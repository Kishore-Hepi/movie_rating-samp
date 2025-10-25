async function fetchReviews() {
    const res = await fetch("/api/reviews");
    const reviews = await res.json();
    const reviewContainer = document.getElementById("reviews");
  
    reviewContainer.innerHTML = reviews
      .map(
        (r) => `
        <div class="review">
          <h3>${r.movie} (${r.rating}⭐)</h3>
          <p>${r.review}</p>
        </div>
      `
      )
      .join("");
  }
  
  document.getElementById("reviewForm").addEventListener("submit", async (e) => {
    e.preventDefault();
  
    const movie = document.getElementById("movie").value;
    const rating = document.getElementById("rating").value;
    const review = document.getElementById("review").value;
  
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movie, rating, review }),
    });
  
    if (res.ok) {
      document.getElementById("reviewForm").reset();
      fetchReviews();
    }
  });
  
  fetchReviews();
  