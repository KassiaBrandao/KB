# Instalação das Dependências do MUI

Para que o projeto funcione corretamente com Styled Components do Material-UI, execute os seguintes comandos:

## 1. Instalar as dependências do MUI

```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
```

## 2. Verificar se a instalação foi bem-sucedida

Após a instalação, o package.json deve incluir as seguintes dependências:

```json
{
  "dependencies": {
    "@mui/material": "^5.x.x",
    "@emotion/react": "^11.x.x",
    "@emotion/styled": "^11.x.x",
    "@mui/icons-material": "^5.x.x"
  }
}
```

## 3. Executar o projeto

```bash
npm start
```

## Componentes Convertidos

✅ **Navbar** - Convertido para Styled Components
✅ **Home Page** - Convertido para Styled Components  
✅ **App.js** - Configurado com ThemeProvider
✅ **Arquivos CSS removidos** - Substituídos por Styled Components

## Funcionalidades Mantidas

- ✅ Logo com letras K espelhadas
- ✅ Fundo degradê vermelho para preto
- ✅ Menu responsivo com Drawer do MUI
- ✅ Botão "Mint is Live" destacado
- ✅ Todas as seções da página Home
- ✅ Responsividade completa
- ✅ Efeitos hover e animações 