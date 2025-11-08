# 🎲 Bingo Online

Uma aplicação web responsiva e mobile-first para jogar bingo online com amigos!

## ✨ Funcionalidades

### Implementadas

- ✅ **Criação de Jogos**: Crie novos jogos de bingo com ou sem senha
- ✅ **IDs Únicos Divertidos**: Cada jogo tem um ID único e pronunciável em português (ex: "tartaruga-valente-amarela")
- ✅ **Links Compartilháveis**: Compartilhe facilmente o jogo com amigos através de um link único
- ✅ **Tabuleiro Interativo**: Visualize todos os números de 1 a 75 organizados por letras (B-I-N-G-O)
- ✅ **Painel do Host**: Interface exclusiva para o host adicionar números sorteados
- ✅ **Sistema de Prêmios**: Configure prêmios opcionais:
  - Cartela Cheia
  - Linha Horizontal
  - Linha Vertical
  - Linha Diagonal
  - Quatro Cantos
  - Quatro Meios
- ✅ **Atualização em Tempo Real**: Os números sorteados aparecem automaticamente para todos os jogadores
- ✅ **Design Responsivo**: Interface otimizada para mobile, tablet e desktop
- ✅ **Desfazer Sorteio**: Host pode desfazer o último número sorteado

### Planejadas para o Futuro

- 🔄 **Gerador de Cartelas**: Gere cartelas únicas automaticamente
- 🔄 **Anotação Online**: Marque os números diretamente na cartela virtual
- 🔄 **Sorteio Automático**: Sistema de sorteio automático de números
- 🔄 **WebSocket**: Atualização instantânea sem polling
- 🔄 **Histórico de Jogos**: Salve e reveja jogos anteriores

## 🚀 Como Usar

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositório>

# Entre na pasta do projeto
cd Bingo

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

### Criando um Jogo

1. Acesse a página inicial
2. (Opcional) Ative "Proteger jogo com senha" e defina uma senha
3. (Opcional) Selecione os tipos de prêmios e defina os valores
4. Clique em "Criar Novo Jogo"
5. Você será redirecionado para a página do jogo com um ID único
6. Compartilhe o link com os jogadores!

### Como Host

Como criador do jogo, você terá acesso ao **Painel do Host** que permite:

- Adicionar números sorteados (1-75)
- Desfazer o último número sorteado
- Ver o histórico dos últimos 10 números

### Como Jogador

Os jogadores podem:

- Acessar o jogo através do link compartilhado
- Visualizar todos os números sorteados em tempo real
- Ver os prêmios configurados
- Marcar os números em suas próprias cartelas físicas

## 🛠️ Tecnologias

- **Next.js 14**: Framework React com App Router
- **TypeScript**: Type safety e melhor experiência de desenvolvimento
- **Tailwind CSS**: Estilização responsiva e moderna
- **Lucide React**: Ícones bonitos e customizáveis
- **File-based Storage**: Armazenamento simples em JSON (pode ser substituído por banco de dados)

## 📁 Estrutura do Projeto

```
Bingo/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── games/          # API routes para gerenciar jogos
│   │   ├── [gameId]/           # Página dinâmica do jogo
│   │   ├── layout.tsx          # Layout principal
│   │   ├── page.tsx            # Página inicial
│   │   └── globals.css         # Estilos globais
│   ├── components/
│   │   ├── BingoBoard.tsx      # Tabuleiro de bingo
│   │   ├── NumberInput.tsx     # Input de números (host)
│   │   └── PrizesList.tsx      # Lista de prêmios
│   ├── lib/
│   │   ├── gameIdGenerator.ts  # Gerador de IDs únicos
│   │   └── storage.ts          # Sistema de armazenamento
│   └── types/
│       └── game.ts             # Tipos TypeScript
├── data/                       # Armazenamento de jogos (gitignored)
└── package.json
```

## 🎮 Exemplo de Uso

1. **Host cria o jogo**: Acessa a home, configura os prêmios e cria o jogo
2. **Sistema gera ID único**: Ex: `tartaruga-valente-amarela`
3. **Link compartilhável**: `https://seu-dominio.com/tartaruga-valente-amarela`
4. **Jogadores acessam**: Todos veem o mesmo tabuleiro
5. **Host sorteia números**: Digita cada número sorteado no painel
6. **Atualização em tempo real**: Todos veem os números marcados instantaneamente
7. **BINGO!**: Jogador completa um padrão de prêmio e avisa ao host

## 🔐 Segurança

- Senhas de jogo (opcional) para jogos privados
- Token de host armazenado no localStorage
- Apenas o host pode adicionar/remover números
- Validação de números (1-75, sem duplicatas)

## 📱 Responsividade

A aplicação foi desenvolvida com **mobile-first approach**:

- ✅ Funciona perfeitamente em smartphones
- ✅ Adaptado para tablets
- ✅ Otimizado para desktop

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.