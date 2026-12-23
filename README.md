# client-journey-app-demo

**EN:** A small React Native (Expo) sample of a client-journey tracking app: a six-stage progress dashboard, a family folder with missing-document alerts, ready-to-download certificates and a "get back to me" form. The rules are pure, tested functions. Brand, names and data are fictitious; nothing talks to a real backend.

Amostra de um aplicativo móvel de acompanhamento da jornada do cliente, feita com React Native e Expo. É uma versão simplificada, escrita do zero, a partir de uma demonstração de telas. **A marca "Jabuti", os nomes e os dados são fictícios**, e nada se conecta a um sistema real.

<p>
  <img src="docs/captura-painel.png" alt="Tela Painel: seis etapas, etapa atual e status do processo" width="280" />
  <img src="docs/captura-pasta.png" alt="Tela Pasta: três membros da família e uma certidão que falta anexar" width="280" />
</p>

## O que a amostra mostra

- **Painel** com as seis etapas do processo, a etapa atual e o status, para o cliente não precisar perguntar.
- **Pasta da família**: lista o que falta anexar, por pessoa, e atualiza o resumo ao anexar (a anexação é simulada, em memória).
- **Certidões**: o que já está pronto e o que está em preparo.
- **Retorno**: campo de mensagem que só habilita o envio com texto suficiente.
- **Regras isoladas e testadas** em `src/logica.ts` (progresso das etapas, pendências, resumos).
- **Acessibilidade**: papéis de aba e botão, rótulos para leitores de tela e alvos de toque de pelo menos 44 px. Na versão web, a verificação com axe não encontrou violações nas quatro telas.

## Como rodar

Node 20 ou mais novo.

```bash
npm install
npm test            # 6 testes das regras
npm run typecheck
npm run web         # abre no navegador
npm start           # QR code para o app Expo Go, no celular
```

Para gerar a versão web estática: `npm run build:web` (saída em `dist/`).

## Estrutura

```
App.tsx               abas de navegação
src/dados.ts          dados fictícios
src/logica.ts         regras (puras, com testes em tests/)
src/telas/            Painel, Pasta, Certidões e Retorno
src/tema.ts           cores e espaçamento
```

## Limites

É uma amostra de interface e de regras: não tem login, backend, notificações nem envio real de arquivos ou mensagens. Testada na versão web; o código usa apenas componentes básicos do React Native, mas não foi executado em aparelho físico nesta amostra.
