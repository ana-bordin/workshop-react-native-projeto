# PetShop App

Aplicativo React Native para gerenciamento de pets em um petshop.

## Funcionalidades

- ✅ Listagem de pets com FlatList
- ✅ Cadastro de novos pets
- ✅ Edição de pets existentes
- ✅ Visualização de detalhes do pet
- ✅ Exclusão de pets
- ✅ Navegação entre telas
- ✅ Integração com API REST (JSON Server)
- ✅ Hooks customizados para gerenciamento de estado
- ✅ Componentes reutilizáveis
- ✅ Interface responsiva e moderna

## Tecnologias Utilizadas

- React Native
- Expo
- React Navigation
- JSON Server (Backend Mock)
- Hooks customizados
- Fetch API

## Estrutura do Projeto

```
projeto ana/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── PetCard.js
│   │   ├── CustomButton.js
│   │   └── CustomTextInput.js
│   ├── screens/         # Telas do aplicativo
│   │   ├── HomeScreen.js
│   │   ├── PetListScreen.js
│   │   ├── PetDetailScreen.js
│   │   └── PetFormScreen.js
│   ├── hooks/           # Hooks customizados
│   │   └── usePets.js
│   ├── services/        # Serviços de API
│   │   └── petService.js
│   └── config/          # Configurações
│       └── api.js
├── db.json              # Banco de dados mock
├── App.js               # Componente principal
├── package.json
└── README.md
```

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor JSON Server (em um terminal separado):
```bash
npm run server
```

3. Inicie o aplicativo Expo:
```bash
npm start
```

## Configuração da API

O aplicativo está configurado para se conectar ao JSON Server na porta 3001. Certifique-se de que o servidor está rodando antes de usar o app.

Para alterar a URL da API, edite o arquivo `src/config/api.js`.

## Uso

1. **Tela Inicial**: Apresenta opções para ver a lista de pets ou cadastrar um novo
2. **Lista de Pets**: Exibe todos os pets cadastrados com opção de atualizar (pull to refresh)
3. **Detalhes do Pet**: Mostra informações completas do pet selecionado
4. **Formulário**: Permite cadastrar ou editar um pet

## Componentes Principais

### usePets Hook
Hook customizado que gerencia o estado dos pets, incluindo:
- Carregamento de lista
- Criação de novos pets
- Atualização de pets
- Exclusão de pets
- Tratamento de erros

### PetCard
Componente visual para exibir informações resumidas de um pet na lista.

### CustomButton
Botão reutilizável com suporte a loading e diferentes variantes.

### CustomTextInput
Input customizado com label e suporte a multiline.

