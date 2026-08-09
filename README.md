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

O painel geral fica atrás de uma tela de login. Para a demonstração, use:

- **E-mail:** `admin@focushub.com`
- **Senha:** `focus123`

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
