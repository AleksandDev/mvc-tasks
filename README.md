# MVC Tarefas

Aplicação web de gerenciamento de tarefas desenvolvida durante o curso de Node.js do **Senac**.

O projeto utiliza o padrão arquitetural **MVC (Model-View-Controller)** e oferece uma interface web para criar, editar e excluir tarefas, além de uma API REST para acesso aos dados.

## Contexto do desenvolvimento

- **Backend:** desenvolvido em aula durante o curso de Node.js no Senac.
- **Frontend:** criado com auxílio de inteligência artificial (IA), utilizando EJS, HTML e CSS.
- **Persistência:** os dados são armazenados localmente no arquivo `data/tarefas.json`.

## Tecnologias utilizadas

- Node.js
- Express
- EJS
- HTML5
- CSS3
- JSON

## Funcionalidades

- Listagem de tarefas
- Criação de tarefas
- Edição de tarefas
- Exclusão de tarefas
- Marcação de tarefas como concluídas
- Validação de título obrigatório
- API REST para operações CRUD
- Tratamento de páginas e tarefas não encontradas

## Como executar

### Pré-requisitos

- Node.js instalado
- npm instalado

### Instalação

No terminal, dentro da pasta do projeto, execute:

```bash
npm install
```

### Inicialização

```bash
npm start
```

A aplicação estará disponível em:

```text
http://localhost:3001
```

## Testes de sintaxe

Para verificar a sintaxe dos principais arquivos JavaScript:

```bash
npm test
```

## API REST

A API está disponível no prefixo `/api/tarefas`.

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/tarefas` | Lista todas as tarefas |
| GET | `/api/tarefas/:id` | Busca uma tarefa pelo ID |
| POST | `/api/tarefas` | Cria uma nova tarefa |
| PUT | `/api/tarefas/:id` | Atualiza uma tarefa |
| DELETE | `/api/tarefas/:id` | Remove uma tarefa |

### Exemplo de criação

```http
POST http://localhost:3001/api/tarefas
Content-Type: application/json

{
  "titulo": "Estudar Node.js",
  "descricao": "Revisar os conceitos de MVC"
}
```

## Estrutura do projeto

```text
mvc-tarefas/
├── app.js                  # Configuração e inicialização do servidor
├── controllers/            # Regras de controle da aplicação
├── data/                   # Arquivo JSON utilizado como banco de dados
├── models/                 # Operações de leitura e escrita das tarefas
├── public/                 # Arquivos públicos, como folhas de estilo
├── routes/                 # Rotas web e rotas da API
├── views/                  # Páginas e componentes EJS
├── package.json            # Dependências e scripts do projeto
└── testes.http             # Exemplos de requisições para a API
```

## Observação

Este projeto foi desenvolvido com finalidade educacional como parte da formação em Node.js no Senac. O backend representa os conhecimentos praticados em aula, enquanto a camada visual do frontend foi elaborada com apoio de IA.
