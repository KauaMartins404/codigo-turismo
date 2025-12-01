document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const toggleLink = document.getElementById("toggle-link");
  const formTitle = document.getElementById("form-title");

  let isLogin = true;

  // Alternar entre login e cadastro
  toggleLink.addEventListener("click", () => {
    isLogin = !isLogin;

    if (isLogin) {
      loginForm.classList.add("active");
      registerForm.classList.remove("active");
      formTitle.textContent = "Login";
      toggleLink.textContent = "Não tem uma conta? Cadastre-se";
    } else {
      loginForm.classList.remove("active");
      registerForm.classList.add("active");
      formTitle.textContent = "Cadastro";
      toggleLink.textContent = "Já tem uma conta? Faça login";
    }
  });

  // Redirecionar ao fazer login (Ações de login e cadastro devem ser tratadas pelo backend)
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
    // Aqui deve ser a lógica de envio de dados para o servidor
    // Por enquanto, apenas redireciona como no código original
    window.location.href = "../homepage/index.html"; 
  });

  // Validação básica de senhas iguais no cadastro
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Os IDs dos campos de senha foram alterados no HTML
    const senha = document.getElementById("register-senha").value;
    const confirmar = document.getElementById("confirmar-senha").value;

    if (senha !== confirmar) {
      alert("As senhas não coincidem!");
      return;
    }

    // Aqui deve ser a lógica de envio de dados para o servidor
    // Por enquanto, apenas redireciona como no código original [:)]
    window.location.href = "../homepage/index.html";
  });

  // Ajuste 1: Alternar visibilidade da senha com o ícone de olho (Generalizado)
  const togglePasswordIcons = document.querySelectorAll(".toggle-password");

  togglePasswordIcons.forEach(icon => {
    icon.addEventListener("click", () => {
      const targetId = icon.getAttribute("data-target");
      const targetInput = document.getElementById(targetId);

      if (targetInput) {
        const type = targetInput.type === "password" ? "text" : "password";
        targetInput.type = type;
        
        // Alterna o ícone de revelar senha
        icon.classList.toggle("fa-eye");
        icon.classList.toggle("fa-eye-slash");
      }
    });
  });

  // Ajuste 2: Máscara automática para telefone (Melhorada e mais robusta)
  const telefoneInput = document.getElementById("telefone");
  telefoneInput.addEventListener("input", (e) => {
    let valor = telefoneInput.value.replace(/\D/g, ""); // Remove tudo que não é dígito

    // Limita a 11 dígitos (DDD + 9 dígitos)
    if (valor.length > 11) {
      valor = valor.slice(0, 11);
    }

    // Aplica a máscara
    if (valor.length > 6) {
      // (99) 99999-9999 ou (99) 9999-9999
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}${valor.length > 7 ? '-' + valor.slice(7, 11) : ''}`;
    } else if (valor.length > 2) {
      // (99) 9999
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
    } else if (valor.length > 0) {
      // (99
      valor = `(${valor.slice(0, 2)}`;
    } else {
      valor = '';
    }
    
    telefoneInput.value = valor;
  });
});