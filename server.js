const WebSocket = require('ws');

const servidor = new WebSocket.Server({ port: 8080 });

console.log('Servidor WebSocket rodando em ws://localhost:8080');

function enviarParaTodos(dados) {
    servidor.clients.forEach((cliente) => {
        if (cliente.readyState === WebSocket.OPEN) {
            cliente.send(JSON.stringify(dados));
        }
    });
}

function atualizarUsuariosOnline() {
    enviarParaTodos({
        tipo: 'usuarios',
        quantidade: servidor.clients.size
    });
}

servidor.on('connection', (cliente) => {
    console.log('Novo cliente conectado!');

    atualizarUsuariosOnline();

    cliente.on('message', (mensagem) => {
        const dados = JSON.parse(mensagem.toString());

        if (dados.tipo === 'entrada') {
            cliente.nome = dados.nome;

            enviarParaTodos({
                tipo: 'sistema',
                texto: `${dados.nome} entrou no chat`
            });

            atualizarUsuariosOnline();
        }

        if (dados.tipo === 'mensagem') {
            const horario = new Date().toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });

            enviarParaTodos({
                tipo: 'mensagem',
                nome: dados.nome,
                texto: dados.texto,
                horario: horario
            });
        }
    });

    cliente.on('close', () => {
        console.log('Cliente desconectado.');

        if (cliente.nome) {
            enviarParaTodos({
                tipo: 'sistema',
                texto: `${cliente.nome} saiu do chat`
            });
        }

        atualizarUsuariosOnline();
    });
});