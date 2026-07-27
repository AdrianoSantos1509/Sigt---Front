# SIGT — Frontend (Sistema Integrado de Gestão de Turmas)

React + TypeScript + Vite, consumindo a API do `sistema-turmas-backend`.

## Setup

1. Instalar dependências:
   ```
   npm install
   ```

2. Copiar o arquivo de ambiente e apontar para o backend:
   ```
   cp .env.example .env
   ```
   Por padrão espera o backend em `http://localhost:3333` (o mesmo que
   apareceu no seu terminal ao subir o backend).

3. Rodar em desenvolvimento:
   ```
   npm run dev
   ```
   Abre em `http://localhost:5173`.

## Telas implementadas

Seguindo a jornada que desenhamos: Login → Dashboard → (Turmas / Calendário /
Mapa de salas) → Detalhe da turma → Criar/editar.

| Tela | Rota | O que faz |
|---|---|---|
| Login | `/login` | Acesso (autenticação real ainda não existe no backend — ver observação abaixo) |
| Dashboard | `/` | Cards com totais (em andamento, pendentes, pendências de alocação) + próximos términos |
| Lista de turmas | `/turmas` | Tabela com filtro por status e turno, clique abre o detalhe |
| Nova turma | `/turmas/nova` | Formulário completo de cadastro |
| Detalhe da turma | `/turmas/:id` | Cronograma, instrutor/sala, UCs, substituições |
| Editar turma | `/turmas/:id/editar` | Mesmo formulário, pré-preenchido |
| Calendário | `/calendario` | Todas as turmas ordenadas por data de início, com situação (a iniciar / em curso / concluída) |
| Mapa de salas | `/salas` | Cada sala e quais turmas a ocupam hoje |

## Sobre o login

O backend ainda não tem autenticação (está listado como pendência no README
dele). Por isso o login hoje só grava um usuário fictício no navegador para
liberar a navegação — **não é seguro e não deve ir para produção assim**.
Quando o backend tiver login de verdade, troco essa parte para chamar a API.

## Ainda não implementado (próximos passos)

- Autenticação real (depende do backend)
- Edição de UCs, substituições e pendências de alocação direto pela tela de
  detalhe (hoje são só leitura)
- Validação de conflito de sala/horário no formulário de turma
- Paginação na lista de turmas (hoje traz tudo de uma vez)
