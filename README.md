####### Lab 04: CI com GitHub Actionssss

## Objetivos

- Explicar o que o CI protege e o que não protege.
- Diferenciar unit test, integration test e mock.
- Transformar um teste que falha em bloqueio de merge.

Princípios: fail fast, feedback rápido, `main` como fonte da verdade.

## Cenário

Uma loja tem uma regra de preço usada pelo checkout e pelo orçamento. Várias mudanças chegam à `main` toda semana e ninguém pode depender de lembrar de rodar os testes.

```
checkout.js ─┐
             ├─► pricing.js
quote.js ────┘

branch → PR → CI (npm ci → npm test) → ✅ merge liberado
                                     → ❌ merge bloqueado
```

## Mapa de leitura

| Arquivo                    | Papel                                          |
| -------------------------- | ---------------------------------------------- |
| `.github/workflows/ci.yml` | **Comece aqui**: quando e como o pipeline roda |
| `src/pricing.js`           | Regra compartilhada                            |
| `src/checkout.js`          | Entrada do pedido: valida, calcula, grava      |
| `src/quote.js`             | Orçamento: calcula, não grava                  |
| `test/`                    | Um arquivo por módulo                          |

## Como rodar

Local:

    npm ci
    npm test

No GitHub:

1. Crie um repositório público vazio.
2. Nesta pasta: `git init -b main`, `git add .`, `git commit -m "lab 04"`, `git remote add origin <url>`, `git push -u origin main`.
3. Confira a execução na aba **Actions**.
4. Em **Settings → Rules → Rulesets**, crie uma regra para a `main`: exigir pull request e exigir o status check `test`. Deixe a lista de bypass vazia.

## Critérios de aceitação

- O workflow roda em um PR e aparece verde.
- Com um teste falhando, o botão de merge fica bloqueado.
- Um push direto na `main` é recusado.

## Desafios

- Preveja o que acontece se você tirar o `pull_request` do workflow mantendo o check obrigatório.
- Diga qual teste falharia se o limite de frete grátis mudasse, antes de rodar.

## Perguntas de revisão

- Por que `npm ci` e não `npm install` no pipeline?
- O que um CI verde não garante?
- Onde você colocaria uma credencial da AWS que o pipeline precisasse?

## Flashcards

| Pergunta                | Resposta                                                                  |
| ----------------------- | ------------------------------------------------------------------------- |
| O que é CI?             | Verificar automaticamente cada mudança antes de integrá-la                |
| O que bloqueia o merge? | A regra na branch que exige o check, não o workflow sozinho               |
| Unit test               | Testa uma regra isolada                                                   |
| Integration test        | Testa peças funcionando juntas                                            |
| Mock                    | Substituto de uma dependência, que permite verificar como ela foi chamada |
