export class Notificacao {
    constructor(destinatario, mensagem) {
        this.destinatario = destinatario;
        this.mensagem = mensagem;
    }
    enviar() {
        return `Enviando notificação para ${this.destinatario}`;
    }
}