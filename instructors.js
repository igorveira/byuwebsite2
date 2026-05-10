document.querySelector('.missing-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const instructorName = document.getElementById('missing-instructor').value;
    const userEmail = document.getElementById('user-email').value;

    // Aqui você pode adicionar lógica para enviar os dados para um servidor
    console.log('Instrutor pesquisado:', instructorName);
    console.log('E-mail do usuário:', userEmail);

    // Feedback visual para o usuário
    alert(`Obrigado! Vamos pesquisar sobre ${instructorName} e entraremos em contato${userEmail ? ' pelo e-mail fornecido' : ''}.`);

    // Limpa o formulário
    this.reset();
});