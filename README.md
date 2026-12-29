# Next Stop English

Englisch lernen von A1 bis C1, ohne Konto und ohne Leben zu verlieren. Fehler kommen wieder, bis sie sitzen.

Die App besteht nur aus statischen Dateien und läuft über GitHub Pages. Schriften: siehe `fonts/LICENSE.txt`.

## Tonaufnahmen

`ton/` enthält zu jedem festen Wort und Satz eine Aufnahme, `ton.js` die Liste dazu. Erzeugt mit [Piper](https://github.com/OHF-Voice/piper1-gpl) und der Stimme „en_GB cori“ (trainiert mit gemeinfreien LibriVox-Aufnahmen). Einzelne Wörter: „en_US ljspeech“ (gemeinfrei) und „en_GB alba“ (CC BY 4.0, University of Edinburgh, https://datashare.ed.ac.uk/handle/10283/3270). Der Dateiname ergibt sich aus dem Text (`tonId` in `app.js`). Neue Sätze brauchen eine neue Aufnahme, sonst liest die Stimme des Geräts vor.

## Preisblick

`angebote/` ist eine eigene kleine App: Angebote und Preise von Billa, Spar, Hofer und Lidl in Österreich, mit Suche nach dem günstigsten Grundpreis. `.github/workflows/angebote.yml` holt die Preise täglich und legt sie in den Zweig `angebote-daten`; `angebote/daten.json` ist der mitgelieferte Stand für den Fall, dass dieser Zweig fehlt. Quellen: [heisse-preise.io](https://heisse-preise.io) (Billa, Spar), hofer.at und lidl.at. Tests: `node --test angebote/tools/*.test.*`
