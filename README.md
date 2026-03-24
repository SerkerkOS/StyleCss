# Projeto Tres - React Router

Projeto React com React Router para praticar configuracao de rotas, componentes de pagina, layout compartilhado e lazy loading com `React.Suspense`.
Inclui uma tela de login estilizada com PrimeReact e CSS tradicional.

## Requisitos da Atividade Atendidos
- Configuracao do React Router no app principal
- Paginas: Home, About, Contact
- Layout compartilhado (Header, Sidebar, Footer)
- Rotas com `Route` e navegacao com `Link`
- Lazy loading com `React.Suspense`
- Rota com parametro `/user/:id`
- Pagina 404 para rotas invalidas
- Tela de login com PrimeReact e interatividade de senha

## Estrutura
- `src/App.jsx`: rotas com lazy loading
- `src/layouts/MainLayout.jsx`: layout comum
- `src/components/`: Header, Sidebar, Footer
- `src/pages/`: Home, About, Contact, UserProfile, NotFound
- `src/pages/Login.jsx`: tela de login com PrimeReact
- `src/pages/login.css`: estilos personalizados da tela de login

## Como Rodar
```bash
npm install
npm run dev
```

## Build de Producao
```bash
npm run build
npm run preview
```

## Publicar no GitHub
```bash
git init
git add .
git commit -m "Configura rotas com React Router e layout"
git branch -M main
git remote add origin <URL_DO_REPOSITORIO>
git push -u origin main
```
