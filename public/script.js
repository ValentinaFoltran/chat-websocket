const socket = new WebSocket('ws://localhost:8080');

const nomeInput = document.getElementById('nome');

const mensagemInput =
    document.getElementById('mensagem');

const botaoEntrar =
    document.getElementById('entrar');

const botaoEnviar =
    document.getElementById('enviar');

const mensagens =
    document.getElementById('mensagens');

const usuariosOnline =
    document.getElementById('online');

const numeroOnline =
    document.getElementById('online-numero');

const statusConexao =
    document.getElementById('status');

const bolinhaStatus =
    document.getElementById('bolinha-status');

let nomeUsuario = '';



/* ============================= */
/* CONEXÃO */
/* ============================= */

socket.addEventListener('open', () => {

    statusConexao.textContent = 'Conectado';

    bolinhaStatus.style.background = '#22c55e';

});


socket.addEventListener('close', () => {

    statusConexao.textContent = 'Desconectado';

    bolinhaStatus.style.background = '#ef4444';

});


socket.addEventListener('error', () => {

    statusConexao.textContent = 'Erro na conexão';

    bolinhaStatus.style.background = '#ef4444';

});



/* ============================= */
/* BOTÕES */
/* ============================= */

botaoEntrar.addEventListener(
    'click',
    entrarNoChat
);

botaoEnviar.addEventListener(
    'click',
    enviarMensagem
);



/* ENTER NO NOME */

nomeInput.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {

        entrarNoChat();

    }

});


/* ENTER NA MENSAGEM */

mensagemInput.addEventListener(
    'keydown',
    (event) => {

        if (event.key === 'Enter') {

            enviarMensagem();

        }

    }
);



/* ============================= */
/* ENTRAR NO CHAT */
/* ============================= */

function entrarNoChat() {

    const nome =
        nomeInput.value.trim();

    if (nome === '') {

        alert('Digite seu nome!');

        return;

    }

    if (socket.readyState !== WebSocket.OPEN) {

        alert(
            'Ainda não foi possível conectar ao servidor.'
        );

        return;

    }

    nomeUsuario = nome;


    socket.send(
        JSON.stringify({

            tipo: 'entrada',

            nome: nomeUsuario

        })
    );


    nomeInput.disabled = true;

    botaoEntrar.disabled = true;

    mensagemInput.disabled = false;

    botaoEnviar.disabled = false;


    mensagemInput.focus();

}



/* ============================= */
/* ENVIAR MENSAGEM */
/* ============================= */

function enviarMensagem() {

    const texto =
        mensagemInput.value.trim();

    if (texto === '') {

        return;

    }


    socket.send(
        JSON.stringify({

            tipo: 'mensagem',

            nome: nomeUsuario,

            texto: texto

        })
    );


    mensagemInput.value = '';

    mensagemInput.focus();

}



/* ============================= */
/* RECEBER DADOS */
/* ============================= */

socket.addEventListener(
    'message',
    (event) => {

        const dados =
            JSON.parse(event.data);


        /* USUÁRIOS ONLINE */

        if (dados.tipo === 'usuarios') {

            usuariosOnline.textContent =
                `Usuários online: ${dados.quantidade}`;

            numeroOnline.textContent =
                dados.quantidade;

        }


        /* AVISOS DO SISTEMA */

        if (dados.tipo === 'sistema') {

            removerMensagemInicial();


            const aviso =
                document.createElement('div');


            aviso.classList.add('sistema');


            aviso.textContent =
                dados.texto;


            mensagens.appendChild(aviso);

        }


        /* MENSAGENS */

        if (dados.tipo === 'mensagem') {

            removerMensagemInicial();


            const mensagem =
                document.createElement('div');


            mensagem.classList.add(
                'mensagem'
            );


            if (dados.nome === nomeUsuario) {

                mensagem.classList.add(
                    'minha-mensagem'
                );

            } else {

                mensagem.classList.add(
                    'outra-mensagem'
                );

            }


            mensagem.innerHTML = `

                <div class="cabecalho-mensagem">

                    <strong>
                        ${dados.nome}
                    </strong>

                    <span>
                        ${dados.horario}
                    </span>

                </div>

                <div>
                    ${dados.texto}
                </div>

            `;


            mensagens.appendChild(mensagem);

        }


        mensagens.scrollTop =
            mensagens.scrollHeight;

    }
);



/* ============================= */
/* REMOVER TELA INICIAL */
/* ============================= */

function removerMensagemInicial() {

    const mensagemInicial =
        document.querySelector(
            '.mensagem-inicial'
        );


    if (mensagemInicial) {

        mensagemInicial.remove();

    }

}