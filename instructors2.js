// Função básica de busca (filtro)
document.getElementById('instructor-search').addEventListener('input', function(e) {
    // Obtém o termo de busca digitado e converte para minúsculas
    const searchTerm = e.target.value.toLowerCase();
    // Seleciona todos os elementos de avaliação na página
    const reviews = document.querySelectorAll('.review-container');

    // Percorre cada avaliação
    reviews.forEach(review => {
        // Obtém o texto da avaliação em minúsculas
        const text = review.textContent.toLowerCase();
        // Verifica se o texto da avaliação contém o termo de busca
        if (text.includes(searchTerm)) {
            // Se contém, mostra a avaliação
            review.style.display = 'flex';
        } else {
            // Se não contém, esconde a avaliação
            review.style.display = 'none';
        }
    });
});

// Manipulador de envio do formulário
document.querySelector('.missing-form').addEventListener('submit', function(e) {
    // Previne o comportamento padrão de envio do formulário
    e.preventDefault();
    // Obtém os valores dos campos do formulário
    const instructorName = document.getElementById('missing-instructor').value;
    const userEmail = document.getElementById('user-email').value;

    // Validação: verifica se o nome do instrutor foi preenchido
    if (instructorName.trim() === '') {
        alert('Please enter an instructor name');
        return; // Interrompe a execução se o campo estiver vazio
    }

    // Simulação do envio dos dados para um servidor
    // (na implementação real, aqui seria uma chamada AJAX ou fetch)
    console.log(`Request to research instructor: ${instructorName}`);
    if (userEmail) {
        console.log(`User email for follow-up: ${userEmail}`);
    }

    // Feedback para o usuário
    alert(`Thank you! We'll research ${instructorName} and add them to our database.`);
    // Reseta o formulário após o envio
    this.reset();
});