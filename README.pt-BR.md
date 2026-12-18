# ARA 1685 · Atlas de Física de Partículas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="150" alt="logo">

> Atlas do Modelo Padrão: informe massa, carga e spin para situar uma partícula, converter sua massa e estimar seu comprimento de onda Compton.

## O que faz

Massas de referência: elétron 0,511, múon 105,66, próton 938,27, Higgs 125250 MeV/c².

- Massa da partícula (MeV/c²): `938.27`
- Carga elétrica (e): `1`
- Spin (ℏ): `0.5`

Entradas da demo `[938.27, 1, 0.5]` → **Massa = 0.93827 GeV/c²**.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Como rodar

```sh
make serve   # http://127.0.0.1:16850
./bin/ara1685 demo
./bin/ara1685 calc exemplo/entrada.json
./bin/ara1685 grafico assets/grafico.svg
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1685","porta":16850}` · `GET /api/demo` · `POST /api/calc` com `{"x":…,"y":…,"z":…}`.

## Testes

```sh
make check   # testes + demo + diff do grafico + exemplo
```
Os testes cobrem a fórmula central, a página trilíngue (dicionários EN/PT/ES com chaves idênticas, seletor, preferência salva) e os três READMEs.

## Privacidade

Local e privado: escuta só em `127.0.0.1:16850`, só biblioteca padrão, zero dependências, sem CDN, sem telemetria, sem conta. A demo é determinística e offline (data de referência fixa 2026-12-18, entradas fictícias).

## Limites honestos

Local e privado: seus dados nunca saem desta máquina. Modelo educacional simplificado — as entradas não são validadas contra instrumentos reais e os resultados carregam a incerteza dos fatores declarados.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
