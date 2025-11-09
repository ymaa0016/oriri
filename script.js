window.addEventListener("load", loadPosts);

document.getElementById("postForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && message) {
    const date = new Date().toLocaleString("ja-JP");
    const post = { name, message, date };

    savePost(post);
    addPostToList(post);
    document.getElementById("postForm").reset();
  }
});

function savePost(post) {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.push(post);
  localStorage.setItem("posts", JSON.stringify(posts));
}

function loadPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.forEach(addPostToList);
}

function addPostToList(post) {
  const li = document.createElement("li");
  li.innerHTML = `
    <div class="post-header">
      <span class="author">${post.name}</span>
      <span class="date">${post.date}</span>
    </div>
    <p>${escapeHtml(post.message)}</p>
  `;
  document.getElementById("posts").appendChild(li);
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, function(m) {
    return ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[m];
  });
}
