const API_URL = "https://jsonplaceholder.typicode.com/posts";

async function loadApiPosts() {
  const status = document.getElementById("apiStatus");
  const container = document.getElementById("apiPosts");

  status.textContent = "Loading API data...";
  container.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const posts = await response.json();

    status.textContent = `Successfully fetched ${posts.length} posts.`;

    posts.forEach(post => {
      const card = document.createElement("article");
      card.className = "api-card";

      const title = document.createElement("h3");
      title.textContent = post.title;

      const body = document.createElement("p");
      body.textContent = post.body;

      const id = document.createElement("small");
      id.textContent = `Post ID: ${post.id}`;

      card.append(title, body, id);
      container.appendChild(card);
    });

  } catch (error) {
    status.textContent = "Unable to fetch API data: " + error.message;
  }
}

document.getElementById("loadPosts")
  .addEventListener("click", loadApiPosts);

document.getElementById("refreshPosts")
  .addEventListener("click", loadApiPosts);
