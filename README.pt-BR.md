# ARA 1545 — Registro de Assédio no Trabalho

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Um canal seguro, um registro com data, um próximo passo calmo.

**registro de incidentes de assédio no trabalho com plano seguro de denúncia** · TypeScript · local-first · `127.0.0.1:15450`

![print](assets/print.png)

## O que faz

Pontua um caderno local de itens de direitos/incidentes (status, peso, dias de espera, evidências, gravidade), mostra prioridades em ordem, calcula cobertura de evidências e médias por categoria e emite observações honestas de próximos passos. Tudo roda offline na sua máquina; sem conta, sem nuvem, sem telemetria.

## Demo determinística

```bash
./bin/ara1545 demo
./bin/ara1545 report exemplo/notebook.json
```

The fixed fictional demo (reference date 2026-12-18) scores **39/100** and lists its priorities and notes. Example input: [`exemplo/notebook.json`](exemplo/notebook.json).

![chart](assets/grafico.svg)

## Como rodar

```bash
make serve        # or: ./bin/ara1545 serve
make demo
make grafico
make check
```

Abra a URL local impressa. A interface é completa em inglês (padrão), português e espanhol, com seletor EN/PT/ES visível e preferência salva.

## API

JSON de entrada/saída. O corpo do POST é o objeto-caderno mostrado no arquivo de exemplo.

- `GET /api/health` → `{"ok":true,"agente":"ara1545","porta":15450}`
- `GET /api/demo` → demo input + result
- `POST /api/report` → scored result (also `POST /api/analyze`)

## Testes

```bash
make test
make check
```

Os testes cobrem pontuação, validação, observações especiais, dicionários trilíngues (mesmas chaves EN/PT/ES), links dos READMEs, endpoints health/demo e gráfico determinístico.

## Privacidade

Escuta só em 127.0.0.1. Seu caderno nunca sai da máquina. Guarde registros sensíveis criptografados e com backup fora desta ferramenta.

## Limites honestos

⚠️ Organizador educacional apenas — não é aconselhamento jurídico nem substitui advogado, defensoria, escola, sindicato ou órgão oficial.

Regras, prazos e canais variam por cidade, escola, empregador e país, e mudam. Esta ferramenta organiza informação; não decide direitos, não diagnostica dano nem substitui ajuda profissional/oficial. Em perigo, procure primeiro os serviços locais de emergência.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
