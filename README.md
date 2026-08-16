# Chat WebSocket

Este projeto é um chat em tempo real desenvolvido com WebSocket. Ele permite que diferentes usuários troquem mensagens instantaneamente enquanto estiverem conectados ao servidor.

O projeto utiliza uma arquitetura cliente-servidor: a interface aberta no navegador representa o cliente, enquanto o servidor desenvolvido em Node.js recebe as mensagens e as envia para os demais usuários conectados.

## Funcionalidades

- Entrada do usuário no chat;
- Envio de mensagens em tempo real;
- Exibição das mensagens para todos os usuários conectados;
- Comunicação simultânea entre diferentes abas ou navegadores;
- Identificação do usuário que enviou cada mensagem;
- Interface simples e responsiva.

## Tecnologias utilizadas

- **Node.js:** ambiente utilizado para executar o servidor;
- **WebSocket:** protocolo utilizado para manter a comunicação em tempo real;
- **Biblioteca `ws`:** biblioteca responsável pela implementação do servidor WebSocket;
- **HTML:** estrutura da página;
- **CSS:** estilização da interface;
- **JavaScript:** funcionamento do chat e comunicação com o servidor;
- **Git e GitHub:** versionamento e armazenamento do projeto.

## Estrutura do projeto

```text
chat-websocket/
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── package.json
├── package-lock.json
└── server.js
```

## Requisitos

Antes de executar o projeto, é necessário ter instalado no computador:

- Node.js;
- npm, que normalmente já é instalado junto com o Node.js;
- Um navegador, como Google Chrome, Microsoft Edge, Firefox ou Safari.

Para verificar se o Node.js e o npm estão instalados, execute:

```bash
node --version
npm --version
```

## Como baixar o projeto pelo GitHub

Abra o Terminal, acesse a pasta onde deseja salvar o projeto e execute:

```bash
cd ~/Downloads
git clone https://github.com/ValentinaFoltran/chat-websocket.git
cd chat-websocket
```

Também é possível copiar a pasta `chat-websocket` de um pendrive para a pasta de Downloads do computador.

## Como executar pela primeira vez no macOS

Na primeira vez que o projeto for executado em um computador, é necessário instalar as dependências.

Abra o primeiro Terminal e execute:

```bash
cd ~/Downloads/chat-websocket
npm install
node server.js
```

Quando aparecer a mensagem abaixo, significa que o servidor foi iniciado corretamente:

```text
Servidor WebSocket rodando em ws://localhost:8080
```

O primeiro Terminal deve permanecer aberto durante toda a utilização do chat.

Depois, abra um segundo Terminal e execute:

```bash
cd ~/Downloads/chat-websocket
open public/index.html
```

O chat será aberto no navegador.

## Como executar nas próximas vezes no macOS

Depois que o comando `npm install` já tiver sido executado uma vez no computador, não será necessário repeti-lo.

No primeiro Terminal, execute:

```bash
cd ~/Downloads/chat-websocket
node server.js
```

Deixe esse Terminal aberto.

Em um segundo Terminal, execute:

```bash
cd ~/Downloads/chat-websocket
open public/index.html
```

## Como executar no Windows

No Windows, abra o PowerShell e execute no primeiro terminal:

```powershell
cd Downloads
cd chat-websocket
npm install
node server.js
```

Deixe esse terminal aberto.

Em outro PowerShell, execute:

```powershell
cd Downloads\chat-websocket
start public\index.html
```

Nas próximas execuções, não será necessário utilizar novamente o comando `npm install`.

## Como testar o chat

Para testar a comunicação em tempo real:

1. Inicie o servidor com `node server.js`;
2. Abra o arquivo `public/index.html`;
3. Abra o chat em duas abas ou navegadores diferentes;
4. Utilize um nome diferente em cada aba;
5. Envie mensagens;
6. Verifique se as mensagens aparecem para os usuários conectados.

Todos os usuários precisam estar conectados ao mesmo servidor para que possam trocar mensagens.

## Como encerrar o servidor

Para desligar o servidor, volte ao Terminal em que o comando `node server.js` está sendo executado e pressione:

```text
Control + C
```

Ao fechar ou desligar o servidor, a comunicação entre os usuários será encerrada.

## Funcionamento do WebSocket

Diferentemente de uma comunicação HTTP tradicional, o WebSocket mantém uma conexão aberta entre o cliente e o servidor.

Quando um usuário envia uma mensagem, o navegador encaminha essa informação ao servidor WebSocket. Em seguida, o servidor distribui a mensagem para os usuários conectados. Isso permite que as mensagens apareçam imediatamente, sem a necessidade de atualizar a página.
