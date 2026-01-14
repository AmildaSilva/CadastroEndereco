
document.getElementById('cep').addEventListener('blur', function (evento) {
    const elemento = evento.target;
    const cepInformado = elemento.value;


    if (!(cepInformado.length === 8)) {
        return;
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(resposta => resposta.json())
        .then(dados => {
            if (!dados.erro) {

                document.getElementById('logradouro').value = dados.logradouro;
                document.getElementById('bairro').value = dados.bairro;
                document.getElementById('cidade').value = dados.localidade;
                document.getElementById('estado').value = dados.uf;
            } else {
                alert('CEP não encontrado');
            }

        })
        .catch(erro => console.error('Erro ao buscar o CEP:', erro));
});



document.getElementById('cadastrar').addEventListener('click', function () {



    const cep = document.getElementById('cep').value;
    const logradouro = document.getElementById('logradouro').value;
    const numero = document.getElementById('numero').value;
    const complemento = document.getElementById('complemento').value;
    const bairro = document.getElementById('bairro').value;
    const cidade = document.getElementById('cidade').value;
    const estado = document.getElementById('estado').value;

    localStorage.setItem('cep', cep);
    localStorage.setItem('logradouro', logradouro);
    localStorage.setItem('numero', numero);
    localStorage.setItem('complemento', complemento);
    localStorage.setItem('bairro', bairro);
    localStorage.setItem('cidade', cidade);
    localStorage.setItem('estado', estado);

});



window.addEventListener('load', function () {
    const cep = localStorage.getItem('cep');
    if (cep) {

        const logradouro = localStorage.getItem('logradouro');
        const numero = localStorage.getItem('numero');
        const complemento = localStorage.getItem('complemento');
        const bairro = localStorage.getItem('bairro');
        const cidade = localStorage.getItem('cidade');
        const estado = localStorage.getItem('estado');
        document.getElementById('cep').value = cep;
        document.getElementById('logradouro').value = logradouro;
        document.getElementById('numero').value = numero;
        document.getElementById('complemento').value = complemento;
        document.getElementById('bairro').value = bairro;
        document.getElementById('cidade').value = cidade;
        document.getElementById('estado').value = estado;
    }

});