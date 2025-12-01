// login.js

document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Previne o envio padrão do formulário
    event.preventDefault(); 
    
    alert("Login realizado com sucesso! Redirecionando para o Dashboard.");
    
    // Caminho absoluto para a Dashboard, essencial para funcionar no Spring Boot
    window.location.href = '/dashboard_evasao.html'; 
});