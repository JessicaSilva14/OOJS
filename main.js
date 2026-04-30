// === 1. CONEXÕES E MEMÓRIA ===
import { NotificacaoFactory } from './src/models/NotificacaoFactory'; // Busca a "fábrica" no outro arquivo

// Busca na "gaveta" do navegador o que já foi salvo, ou começa uma lista vazia []
let historicoNotificacoes = JSON.parse(localStorage.getItem('historico')) || [];

// Pega os elementos do HTML para podermos mexer neles
const form = document.getElementById('form-notificacao');
const selectTipo = document.getElementById('tipo');
const inputAssunto = document.getElementById('assunto');
const saida = document.getElementById('saida');
const listaHistorico = document.getElementById('lista-historico');


// === 2. COMPORTAMENTO INICIAL ===

// Assim que a página abre, ele lê o histórico e coloca na tela
document.addEventListener('DOMContentLoaded', () => {
    historicoNotificacoes.forEach(item => exibirNoHistorico(item.tipo, item.mensagem));
});

// Esconde ou mostra o campo "Assunto" dependendo da escolha (Email ou SMS)
selectTipo.addEventListener('change', (e) => {
    inputAssunto.style.display = (e.target.value === 'sms') ? 'none' : 'block';
});

// === 3. O CORAÇÃO DO SISTEMA (BOTÃO ENVIAR) ===
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Não deixa a página recarregar

    // Pega o que o usuário digitou
    const tipo = selectTipo.value;
    const dest = document.getElementById('destinatario').value.trim();
    const msg = document.getElementById('mensagem').value.trim();
    const assuntoValue = inputAssunto.value.trim();

    // SÓ CONTINUA SE A VALIDAÇÃO FOR VERDADEIRA
    if (validarDados(tipo, dest, msg, assuntoValue)) {
        try {
            // Usa a POO para criar a notificação correta
            const notificacao = NotificacaoFactory.criar(tipo, dest, msg, assuntoValue);
            const resultado = notificacao.enviar();

            // 1. Mostra o resultado na caixa de destaque
            saida.innerText = resultado;
            saida.className = "mensagem-saida sucesso"; 

            // 2. Coloca no histórico visual da tela
            exibirNoHistorico(tipo, resultado);

            // 3. SALVA NA GAVETA (localStorage)
            historicoNotificacoes.push({ tipo: tipo, mensagem: resultado });
            localStorage.setItem('historico', JSON.stringify(historicoNotificacoes));

            this.reset(); // Limpa o formulário
        } catch (error) {
            exibirMensagemErro(error.message);
        }
    }
});

// === 4. OS AJUDANTES (FUNÇÕES AUXILIARES) ===

function validarDados(tipo, dest, msg, assunto) {
    if (!dest || !msg) {
        exibirMensagemErro("Preencha todos os campos obrigatórios.");
        return false;
    }
    if (tipo === 'email' && !dest.includes('@')) {
        exibirMensagemErro("E-mail inválido.");
        return false;
    }
    return true; // Se chegou aqui, está tudo certo!
}

function exibirMensagemErro(texto) {
    saida.innerText = "⚠️ " + texto;
    saida.className = "mensagem-saida erro";
}

function exibirNoHistorico(tipo, texto) {
    const li = document.createElement('li'); // Cria um item de lista <li>
    const icone = (tipo === 'email') ? '📧' : '📱';
    li.innerHTML = `<strong>${icone}</strong> ${texto}`;
    listaHistorico.prepend(li); // Coloca no topo da lista visual
}

document.getElementById('btn-limpar').addEventListener('click', () => {
    if (confirm("Tem certeza que deseja apagar tudo?")) {
        localStorage.removeItem('historico'); // Remove do banco de dados local
        document.getElementById('lista-historico').innerHTML = ""; // Limpa a lista na tela
    }
});