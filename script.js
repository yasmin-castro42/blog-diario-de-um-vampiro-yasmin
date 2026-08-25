function toggleLike(button) {
    const countSpan = button.querySelector('.like-count');
    let currentLikes = parseInt(countSpan.textContent);

    button.classList.toggle('liked');

    if (button.classList.contains('liked')) {
        countSpan.textContent = currentLikes + 1;
    } else {
        countSpan.textContent = currentLikes - 1;
    }
}
