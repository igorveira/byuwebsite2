document.getElementById('article-search').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const articles = document.querySelectorAll('.card');

    articles.forEach(article => {
        const title = article.querySelector('h3').textContent.toLowerCase();
        const description = article.querySelector('p').textContent.toLowerCase();
        const combined = title + ' ' + description;

        if (combined.includes(searchTerm)) {
            article.style.display = 'flex';
        } else {
            article.style.display = 'none';
        }
    });
});