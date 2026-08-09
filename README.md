# Focus Business Hub

Painel de gestão para espaços de coworking, com agendamento de profissionais e
repasse direto do pagamento para quem atendeu — sem passar pelo caixa do espaço.

## Funcionalidades

- **Landing page** com apresentação do espaço, profissionais em destaque e depoimentos de clientes.
- **Painel geral** (protegido por login) com visão da operação: ocupação de salas e estações,
  receita do mês, agenda do dia, clientes ativos, avaliações e horários ociosos.
- **Agendamento** com fluxo de 3 passos — escolher profissional, escolher horário e pagar,
  com o valor sendo repassado diretamente para a conta do profissional.

## Acesso ao painel

O painel geral fica atrás de um login com Google, restrito às contas cadastradas em
`ALLOWED_EMAILS` ([src/components/auth/googleAuth.ts](src/components/auth/googleAuth.ts)).
Qualquer outra conta Google consegue autenticar, mas o acesso ao painel é negado.

Essa checagem acontece no navegador (o app não tem backend), então serve para restringir
o acesso casual — não é uma barreira de segurança contra alguém alterando o código do app.

### Configurar o login com Google

1. Crie um **OAuth Client ID** em [console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials)
   (tipo "Web application"), autorizando as origens que vão rodar o app
   (ex.: `http://localhost:5173` em dev e o domínio de produção).
2. Copie `.env.example` para `.env.local` e cole o Client ID em `VITE_GOOGLE_CLIENT_ID`.
3. Reinicie o `npm run dev` se ele já estiver rodando.

Sem essa variável configurada, a tela de login exibe um aviso e o botão de entrar não aparece.

## Como rodar

```bash
npm install
npm run dev
```

Outros scripts disponíveis:

```bash
npm run build    # build de produção (type-check + vite build)
npm run lint      # lint com oxlint
npm run preview   # serve o build de produção localmente
```

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) como build tool e dev server
- [Recharts](https://recharts.org/) para os gráficos do painel
- [Oxlint](https://oxc.rs/) para lint

## Estrutura do projeto

```
src/
  components/
    auth/        # tela de login que protege o painel
    booking/      # fluxo de agendamento (profissional → horário → pagamento)
    landing/      # landing page pública
    *.tsx         # widgets do painel geral
  data/           # dados mockados (profissionais, salas, clientes, receita...)
```
