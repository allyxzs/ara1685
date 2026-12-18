# ARA 1685 · Atlas de Física de Partículas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="150" alt="logo">

> Atlas del Modelo Estándar: ingresa masa, carga y espín para situar una partícula, convertir su masa y estimar su longitud de onda Compton.

## Qué hace

Masas de referencia: electrón 0,511, muón 105,66, protón 938,27, Higgs 125250 MeV/c².

- Masa de la partícula (MeV/c²): `938.27`
- Carga eléctrica (e): `1`
- Espín (ℏ): `0.5`

Entradas de la demo `[938.27, 1, 0.5]` → **Masa = 0.93827 GeV/c²**.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
make serve   # http://127.0.0.1:16850
./bin/ara1685 demo
./bin/ara1685 calc exemplo/entrada.json
./bin/ara1685 grafico assets/grafico.svg
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1685","porta":16850}` · `GET /api/demo` · `POST /api/calc` con `{"x":…,"y":…,"z":…}`.

## Pruebas

```sh
make check   # pruebas + demo + diff del gráfico + ejemplo
```
Las pruebas cubren la fórmula central, la página trilingüe (diccionarios EN/PT/ES con claves idénticas, selector, preferencia guardada) y los tres README.

## Privacidad

Local y privado: escucha solo en `127.0.0.1:16850`, solo biblioteca estándar, cero dependencias, sin CDN, sin telemetría, sin cuenta. La demo es determinista y offline (fecha de referencia fija 2026-12-18, entradas ficticias).

## Límites honestos

Local y privado: tus datos nunca salen de esta máquina. Modelo educativo simplificado — las entradas no se validan contra instrumentos reales y los resultados llevan la incertidumbre de los factores declarados.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
