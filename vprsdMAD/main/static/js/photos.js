// Photo preview with remove (X) button for photo uploads
window.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('photos');
    const preview = document.getElementById('photo-preview');
    if (!fileInput || !preview) return;
    let selectedFiles = [];

    fileInput.addEventListener('change', function(event) {
        selectedFiles = Array.from(event.target.files);
        renderPreviews();
    });

    function renderPreviews() {
        preview.innerHTML = '';
        selectedFiles.forEach((file, idx) => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const wrapper = document.createElement('div');
                    wrapper.style.position = 'relative';
                    wrapper.style.display = 'inline-block';

                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.style.maxWidth = '100px';
                    img.style.maxHeight = '100px';
                    img.style.borderRadius = '8px';
                    img.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';
                    img.style.objectFit = 'cover';
                    img.style.display = 'block';

                    const xBtn = document.createElement('button');
                    xBtn.textContent = '×';
                    xBtn.type = 'button';
                    xBtn.style.position = 'absolute';
                    xBtn.style.top = '2px';
                    xBtn.style.right = '2px';
                    xBtn.title = 'Remove photo';
                    xBtn.addEventListener('click', function() {
                        selectedFiles.splice(idx, 1);
                        updateFileInput();
                        renderPreviews();
                    });

                    wrapper.appendChild(img);
                    wrapper.appendChild(xBtn);
                    preview.appendChild(wrapper);
                };
                reader.readAsDataURL(file);
            }
        });
    }

    function updateFileInput() {
        const dt = new DataTransfer();
        selectedFiles.forEach(file => dt.items.add(file));
        fileInput.files = dt.files;
    }
});
