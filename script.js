let currentUser = 'user123'; // Simulating a logged-in user
let posts = JSON.parse(localStorage.getItem('posts')) || [];

const postBtn = document.getElementById('postBtn');
const postsContainer = document.getElementById('postsContainer');

// Render posts on page load
renderPosts();

postBtn.addEventListener('click', () => {
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const imageInput = document.getElementById('imageInput');

    if (!title || !description || !imageInput.files[0]) {
        alert('Please fill all fields and select an image');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const post = {
            id: Date.now(),
            user: currentUser,
            title,
            description,
            image: e.target.result
        };
        posts.unshift(post); // Add new post to top
        localStorage.setItem('posts', JSON.stringify(posts)); // Save to localStorage
        renderPosts();

        // Clear inputs
        document.getElementById('title').value = '';
        document.getElementById('description').value = '';
        imageInput.value = '';
    };
    reader.readAsDataURL(imageInput.files[0]);
});

function renderPosts() {
    postsContainer.innerHTML = '';
    posts.forEach(post => {
        const postEl = document.createElement('div');
        postEl.classList.add('post');
        postEl.innerHTML = `
            <img src="${post.image}" alt="Post Image">
            <h3>${post.title}</h3>
            <p>${post.description}</p>
            ${post.user === currentUser ? `<button onclick="editPost(${post.id})">Edit</button>` : ''}
        `;
        postsContainer.appendChild(postEl);
    });
}

function editPost(id) {
    const post = posts.find(p => p.id === id);
    const newTitle = prompt('Edit Title', post.title);
    const newDesc = prompt('Edit Description', post.description);
    if (newTitle !== null) post.title = newTitle;
    if (newDesc !== null) post.description = newDesc;

    localStorage.setItem('posts', JSON.stringify(posts)); // Update localStorage
    renderPosts();
}
