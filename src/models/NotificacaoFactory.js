// src/models/NotificacaoFactory.js

export class Notificacao {
    constructor(destinatario, mensagem) {
        this.destinatario = destinatario;
        this.mensagem = mensagem;
    }
    enviar() {
        return `Preparando dados para ${this.destinatario}...`;
    }
}

export class NotificacaoEmail extends Notificacao {
    constructor(destinatario, mensagem, assunto) {
        super(destinatario, mensagem);
        this.assunto = assunto;
    }
    enviar() {
        return `📧 E-mail enviado para ${this.destinatario} com o assunto "${this.assunto}".`;
    }
}

export class NotificacaoSMS extends Notificacao {
    enviar() {
        return `📱 SMS enviado para ${this.destinatario}: ${this.mensagem}`;
    }
}

export class NotificacaoFactory {
    static criar(tipo, destinatario, mensagem, extra) {
        switch (tipo.toLowerCase()) {
            case 'email':
                return new NotificacaoEmail(destinatario, mensagem, extra);
            case 'sms':
                return new NotificacaoSMS(destinatario, mensagem);
            default:
                throw new Error("Tipo de notificação não suportado");
        }
    }
}