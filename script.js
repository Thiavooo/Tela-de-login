function clicar(event) {
            event.preventDefault();//formulário não é enviado

            const email = document.getElementById('email').value.trim();
            const senha = document.getElementById('senha').value.trim();

            if (email === "" || senha === "") {
                alert("Preencha todos os campos");
            } else {
                alert("Login efetuado com sucesso!");
            }
        }