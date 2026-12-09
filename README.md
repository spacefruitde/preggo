# Preggo

Ruhige Schwangerschafts-App für zwei. Erster Stand: statische PWA ohne Backend, alle Daten bleiben lokal im Browser (localStorage).

- **Heute:** SSW aus dem ET, Countdown, Babygröße der Woche, die nächsten To-dos
- **To-dos:** realistische Zeitfenster (ab SSW / bis SSW), abhakbar, Zuständigkeit Partner:in / Schwangere / beide, eigene To-dos
- **Essen:** Lebensmittel-Check mit Antwort in einem Satz, „Schon gegessen, was nun?“, die 5 Regeln, Quellen

Inhalte sind Entwürfe und sollten mit Hebamme/Quellen gegengeprüft werden.

## Starten

```
python3 -m http.server 8000
```
dann http://localhost:8000 öffnen. Für das Handy: auf GitHub Pages (oder Netlify/Vercel) hosten, im Browser öffnen, „Zum Home-Bildschirm“.

## Als Nächstes
Wochenseiten, Termine + ICS, gemeinsamer Paar-Bereich mit Supabase (EU), Web Push.
