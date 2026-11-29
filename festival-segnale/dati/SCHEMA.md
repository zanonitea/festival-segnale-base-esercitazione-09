# Segnale — Scheda dati e schema

## Fonte e aggiornamento

I dati aggiornati sono mantenuti nel foglio Google «Segnale — dati», nelle schede `eventi` e `sedi`, pubblicate in formato CSV.

- Eventi: https://docs.google.com/spreadsheets/d/e/2PACX-1vRU9UFfmFMZWybKdjntLppuPNgUv1JVqWtZyMIUL627vqrYiydyFXCZUa2kbJfWbp0sD94vVL3Xeasw/pub?gid=186289312&single=true&output=csv
- Sedi:https://docs.google.com/spreadsheets/d/e/2PACX-1vRU9UFfmFMZWybKdjntLppuPNgUv1JVqWtZyMIUL627vqrYiydyFXCZUa2kbJfWbp0sD94vVL3Xeasw/pub?gid=398880115&single=true&output=csv
- Notizie:https://docs.google.com/spreadsheets/d/e/2PACX-1vRU9UFfmFMZWybKdjntLppuPNgUv1JVqWtZyMIUL627vqrYiydyFXCZUa2kbJfWbp0sD94vVL3Xeasw/pub?gid=2045933232&single=true&output=csv

La redazione aggiorna eventi e sedi modificando le righe nel foglio Google. Questi aggiornamenti non richiedono modifiche al codice né un commit nella repository. Il Programma legge gli indirizzi CSV pubblicati qui sopra.

I file JSON nella cartella `dati/` sono conservati come copia di riferimento: la pagina Programma non li legge più.

## Entità e relazione

Le entità principali sono **Sede** ed **Evento**. La versione finale contiene sei eventi e tre sedi.

Ogni entità ha un `id` univoco e stabile al suo interno. L’identificativo di una Sede e quello di un Evento appartengono a entità diverse: per esempio, Sede `1` ed Evento `1` sono record distinti.

Una sede può ospitare zero o più eventi. Ogni evento del Programma fa riferimento a una sede tramite `Evento.sede_id`, che deve corrispondere a un `Sede.id`.

Nel foglio e nei CSV, tutti i valori vengono letti come testo, compresi `id` e `sede_id`. Gli identificativi devono quindi essere scritti in modo coerente nelle due schede.

## Campi di Sede

| Campo | Tipo nel CSV | Esempio |
| --- | --- | --- |
| `id` | testo, identificativo | `1` |
| `nome` | testo | `Officina Nord — Sede centrale` |
| `indirizzo` | testo | `Corso Duca degli Abruzzi 24, Torino` |

## Campi di Evento

| Campo | Tipo nel CSV | Esempio |
| --- | --- | --- |
| `id` | testo, identificativo | `1` |
| `titolo` | testo | `Lettere in movimento` |
| `data` | testo, formato YYYY-MM-DD | `2026-06-12` |
| `orario` | testo, formato HH:MM | `10:00` |
| `categoria` | testo | `Incontro` |
| `descrizione` | testo | `Come cambia un messaggio quando cambiano le lettere?` |
| `immagine` | testo, percorso relativo | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | testo | `Lettere geometriche disposte su una griglia` |
| `sede_id` | testo, riferimento a `Sede.id` | `1` |

```mermaid
erDiagram
  SEDE ||--o{ EVENTO : ospita
  SEDE {
    string id PK
    string nome
    string indirizzo
  }
  EVENTO {
    string id PK
    string titolo
    string data
    string orario
    string categoria
    string descrizione
    string immagine
    string immagine\_alt
    string sede\_id FK
  }

