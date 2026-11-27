## ADDED Requirements

### Requirement: Landing estática sem dependências externas
A página inicial `/` SHALL ser renderizada sem banco de dados, sem autenticação e sem nenhuma variável de ambiente, e SHALL ser pré-renderizada como estática no build.

#### Scenario: Build sem variáveis de ambiente
- **WHEN** `npm run build` roda sem nenhuma variável de ambiente configurada
- **THEN** o build termina com sucesso e a rota `/` aparece como estática

#### Scenario: Seções exibidas
- **WHEN** um visitante acessa `/`
- **THEN** a página exibe Header, Hero, Produtos, Vídeo, Matchups, Sobre e Footer
- **THEN** a página não exibe a seção de planos do Lobby nem as amostras de conteúdo

### Requirement: Header sem login
O Header SHALL exibir a navegação por âncoras e os links de redes sociais, e SHALL NOT exibir botão de login ou de acesso ao lobby.

#### Scenario: Visitante abre o menu
- **WHEN** um visitante abre o Header no desktop ou no mobile
- **THEN** aparecem os links Matchups, Sobre e Produtos, e nenhum link para `/login` ou `/lobby`

### Requirement: Contato via WhatsApp para coaching e análise
Os botões "Coaching 1:1" e "Análise de Partida" SHALL abrir o WhatsApp do Titiltei (`https://api.whatsapp.com/send/?phone=5512982700714` com a mensagem pré-preenchida) em uma nova aba, com `rel="noopener noreferrer"`.

#### Scenario: Visitante clica em Agendar
- **WHEN** o visitante clica em "Agendar" no card Coaching 1:1 ou no card Análise de Partida
- **THEN** o WhatsApp abre em uma nova aba, já com a conversa com o número do Titiltei

### Requirement: Download direto do PDF
O botão do card "PDF Guia do Shaco" SHALL baixar o arquivo `/guia-shaco.pdf` diretamente, sem pagamento nem cadastro.

#### Scenario: Visitante clica em Baixar
- **WHEN** o visitante clica em "Baixar" no card PDF Guia do Shaco
- **THEN** o navegador baixa `/guia-shaco.pdf`

### Requirement: Matchups a partir de dados estáticos
A seção de matchups SHALL ler os dados de `src/data/matchups`, sem chamadas a API.

#### Scenario: Visitante abre uma matchup
- **WHEN** o visitante seleciona uma matchup liberada na grade
- **THEN** o painel de detalhes abre com estratégia e dicas, sem requisição de rede

### Requirement: Rotas da antiga plataforma redirecionam para a home
Os caminhos `/lobby`, `/login`, `/register`, `/planos`, `/admin`, `/checkout` e os subcaminhos deles SHALL redirecionar para `/`.

#### Scenario: Visitante acessa link antigo
- **WHEN** um visitante acessa `/lobby/explorar`
- **THEN** é redirecionado para `/`
