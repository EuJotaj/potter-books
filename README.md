# Catálogo de Livros — Harry Potter

Aplicação React que consome a [PotterAPI](https://github.com/fedeperin/potterapi) e apresenta os livros da saga Harry Potter. Ao clicar em **Buscar Livros**, a lista é carregada da API mostrando título e ano de publicação; ao selecionar um livro, um card exibe a capa, o ano, a descrição e o número de páginas.

Atividade da disciplina **Frontend Frameworks** (AV2 — Revisão 2).

## Funcionalidades

- Consulta à API somente após o clique em **Buscar Livros** (sem consulta automática)
- Mensagem **Carregando livros...** e botão desabilitado durante a requisição
- Mensagens de erro para falha de rede e resposta HTTP não exitosa
- Lista gerada dinamicamente com `map()`, exibindo apenas título e ano
- Card de detalhes com capa, título, ano, descrição e número de páginas
- Alternativa visual quando o livro não possui capa (ou a imagem não carrega)
- Layout responsivo para telas estreitas
- Desafio complementar: botão **Limpar seleção**, mensagem para lista vazia e animação discreta ao abrir o card

## Tecnologias utilizadas

- React (`useState`, props, eventos, renderização condicional e de listas)
- JavaScript (ES6+)
- JSX
- CSS
- Fetch API
- Vite

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior (inclui o npm)
- Git
- Conexão com a internet (para consultar a API)

## Como executar

```bash
git clone https://github.com/EuJotaj/potter-books.git
cd potter-books
npm install
npm run dev
```

Depois, abra no navegador o endereço exibido no terminal (por padrão, `http://localhost:5173`).

## Estrutura

```
src/
├── components/
│   ├── BookList/     # lista de livros (recebe livros e função de seleção por props)
│   ├── BookItem/     # item clicável: título e ano
│   └── BookDetails/  # card com capa e detalhes do livro selecionado
├── utils/
│   └── getYear.js    # extrai o ano de releaseDate ("Jun 26, 1997" → "1997")
├── App.jsx           # estados compartilhados e consulta à API
├── App.css
└── main.jsx
```

## API

- Endpoint: `GET https://potterapi-fedeperin.vercel.app/en/books`
- Campos utilizados: `number` (key), `title`, `releaseDate`, `description`, `pages` e `cover`

## Estudante

Janildo Caluête de Farias Júnior
