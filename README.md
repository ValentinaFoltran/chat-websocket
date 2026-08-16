**Chat WebSocket

Este projeto é um chat em tempo real desenvolvido com WebSocket. Ele permite que diferentes usuários troquem mensagens 
instantaneamente enquanto estiverem conectados ao servidor.
O projeto utiliza uma arquitetura cliente-servidor. A página aberta no navegador representa o cliente, enquanto o servidor 
desenvolvido em Node.js recebe as mensagens enviadas e as distribui para os demais usuários conectados.

**Funcionalidades

-Entrada do usuário no chat;
-Envio de mensagens em tempo real;
-Exibição das mensagens para todos os usuários conectados;
-Comunicação simultânea entre diferentes abas ou navegadores;
-Identificação do usuário que enviou cada mensagem;
-Interface simples e responsiva.

**Tecnologias utilizadas

-Node.js: ambiente utilizado para executar o servidor;
-WebSocket: protocolo utilizado para manter a comunicação em tempo real;
-Biblioteca ws: biblioteca responsável pela implementação do servidor WebSocket;
-HTML: utilizado para criar a estrutura da página;
-CSS: utilizado para estilizar a interface;
-JavaScript: utilizado para controlar o funcionamento do chat e a comunicação com o servidor;
-Git e GitHub: utilizados para o versionamento e armazenamento do projeto.

**Estrutura do projeto
A pasta do projeto possui a seguinte estrutura:

chat-websocket/
public/
	index.html
	script.js
	style.css
Outros arquivos:
	package.json
	package-lock.json
	server.js

**Requisitos

Antes de executar o projeto, é necessário ter instalado no computador:
-Node.js;
-npm, que normalmente já é instalado junto com o Node.js;
-Um navegador, como Google Chrome, Microsoft Edge, Firefox ou Safari.

Para verificar se o Node.js e o npm estão instalados, execute no Terminal:
	node --version
	npm --version

**Como baixar o projeto pelo GitHub
A
bra o Terminal e acesse a pasta onde deseja salvar o projeto:
	cd ~/Downloads
Depois, baixe o repositório:
	git clone https://github.com/ValentinaFoltran/chat-websocket.git
Entre na pasta do projeto:
	cd chat-websocket
Também é possível copiar a pasta chat-websocket de um pendrive para a pasta Downloads do computador.

**Como executar pela primeira vez no macOS

Na primeira vez que o projeto for executado em um computador, será necessário instalar as dependências.

Abra o primeiro Terminal e execute:
	cd ~/Downloads/chat-websocket
	npm install
	node server.js
Quando aparecer a seguinte mensagem, significa que o servidor foi iniciado corretamente:
Servidor WebSocket rodando em ws://localhost:8080
O primeiro Terminal deve permanecer aberto durante toda a utilização do chat.

Depois, abra um segundo Terminal e execute:
	cd ~/Downloads/chat-websocket
	open public/index.html
A página do chat será aberta no navegador.

**Como executar nas próximas vezes no macOS

Depois que o comando npm install já tiver sido executado uma vez no computador, não será necessário executá-lo novamente.

Abra o primeiro Terminal e execute:
	cd ~/Downloads/chat-websocket
	node server.js
Deixe esse Terminal aberto.
Depois, abra um segundo Terminal e execute:
	cd ~/Downloads/chat-websocket
	open public/index.html

**Como executar no Windows

Na primeira execução, abra o PowerShell e execute:
	cd Downloads
	cd chat-websocket
	npm install
	node server.js
Deixe esse terminal aberto.
Depois, abra outro PowerShell e execute:
	cd Downloads\chat-websocket
	start public\index.html
Nas próximas execuções, não será necessário utilizar novamente o comando npm install. Será necessário apenas iniciar o servidor 
com node server.js e abrir o arquivo index.html.

**Como testar o chat

Para testar a comunicação em tempo real:
-Inicie o servidor com o comando node server.js;
-Abra o arquivo public/index.html;
-Abra o chat em duas abas ou navegadores diferentes;
-Utilize um nome diferente em cada aba;
-Envie uma mensagem;
-Verifique se a mensagem aparece para os usuários conectados.
-Todos os usuários precisam estar conectados ao mesmo servidor para que possam trocar mensagens.

**Como encerrar o servidor

Para desligar o servidor, volte ao Terminal em que o comando node server.js está sendo executado e pressione:
	Control + C

Ao fechar ou desligar o servidor, a comunicação entre os usuários será encerrada.

**Funcionamento do WebSocket
Diferentemente de uma comunicação HTTP tradicional, o WebSocket mantém uma conexão aberta entre o cliente e o servidor.
Quando um usuário envia uma mensagem, o navegador encaminha essa informação ao servidor WebSocket. Em seguida, o servidor 
distribui a mensagem para os outros usuários conectados. Isso permite que as mensagens apareçam imediatamente, sem a 
necessidade de atualizar a página.

