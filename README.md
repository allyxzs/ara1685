# ARA 1685 · Particle Physics Atlas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="150" alt="logo">

> Standard Model atlas: enter a mass, charge and spin to place a particle, convert its mass and estimate its Compton wavelength.

## What it does

Reference masses: electron 0.511, muon 105.66, proton 938.27, Higgs 125250 MeV/c².

- Particle mass (MeV/c²): `938.27`
- Electric charge (e): `1`
- Spin (ℏ): `0.5`

Demo inputs `[938.27, 1, 0.5]` → **Mass = 0.93827 GeV/c²**.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Run it

```sh
make serve   # http://127.0.0.1:16850
./bin/ara1685 demo
./bin/ara1685 calc exemplo/entrada.json
./bin/ara1685 grafico assets/grafico.svg
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1685","porta":16850}` · `GET /api/demo` · `POST /api/calc` with `{"x":…,"y":…,"z":…}`.

## Tests

```sh
make check   # tests + demo + grafico diff + example
```
Tests cover the core formula, the trilingual page (EN/PT/ES dictionaries with identical keys, selector, saved preference) and the three READMEs.

## Privacy

Local-first and private: binds only to `127.0.0.1:16850`, standard library only, zero dependencies, no CDN, no telemetry, no account. The demo is deterministic and offline (fixed reference date 2026-12-18, fictional inputs).

## Honest limits

Local and private: your data never leaves this machine. Simplified educational model — inputs are not validated against real instruments and results carry the uncertainty of the stated factors.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
