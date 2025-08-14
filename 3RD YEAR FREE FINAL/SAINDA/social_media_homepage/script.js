document.addEventListener('DOMContentLoaded', function() {
    const postButton = document.querySelector('.post-input button');
    const postInput = document.querySelector('.post-input textarea');
    const feed = document.querySelector('.feed');

    postButton.addEventListener('click', function() {
        const postText = postInput.value.trim();
        if (postText) {
            const newPost = document.createElement('div');
            newPost.classList.add('post');
            newPost.innerHTML = `
                <div class="post-header">
                    <img src="https://placekitten.com/40/40" alt="User" class="profile-pic">
                    <h3>User</h3>
                </div>
                <div class="post-content">
                    <p>${postText}</p>
                    <button class="comment-button">Comment</button>
                </div>
            `;
            feed.insertBefore(newPost, feed.children[1]);
            postInput.value = '';
        }
    });

    const commentButtons = document.querySelectorAll('.comment-button');
    commentButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            const post = event.target.closest('.post');
            const userName = post.querySelector('.post-header h3').textContent;
            const postContent = post.querySelector('.post-content p').textContent;

            const modal = document.createElement('div');
            modal.classList.add('modal');
            modal.innerHTML = `
                <div class="modal-content">
                    <h3>${userName}</h3>
                    <p>${postContent}</p>
                    <textarea placeholder="Type your comment"></textarea>
                    <button class="modal-close">Close</button>
                </div>
            `;
            document.body.appendChild(modal);
            const modalClose = modal.querySelector('.modal-close');
            modalClose.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
        });
    });
});
// Add a console.log to check if the script is working
console.log('Script is running');

fetch('/api/data', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    },
})
.then(response => response.json())
.then(data => {
    const feed = document.querySelector('.feed');
    data.forEach(post => {
        const newPost = document.createElement('div');
        newPost.classList.add('post');
        newPost.innerHTML = `
            <div class="post-header">
                <img src="https://placekitten.com/40/40" alt="User" class="profile-pic">
                <h3>${post.user}</h3>
            </div>
            <div class="post-content">
                <p>${post.content}</p>
                <button class="comment-button">Comment</button>
            </div>
        `;
        feed.insertBefore(newPost, feed.children[1]);
    });
})
.catch(error => console.error('Error:', error));

