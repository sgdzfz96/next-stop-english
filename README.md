# Next Stop English

Englisch lernen von A1 bis C1, ohne Konto und ohne Leben zu verlieren. Fehler kommen wieder, bis sie sitzen.

Die App besteht nur aus statischen Dateien und läuft über GitHub Pages. Schriften: siehe `fonts/LICENSE.txt`.

## Tonaufnahmen

`ton/` enthält zu jedem festen Wort und Satz eine Aufnahme, `ton.js` die Liste dazu. Erzeugt mit [Piper](https://github.com/OHF-Voice/piper1-gpl) und der Stimme „en_GB cori“ (trainiert mit gemeinfreien LibriVox-Aufnahmen). Der Dateiname ergibt sich aus dem Text (`tonId` in `app.js`). Neue Sätze brauchen eine neue Aufnahme, sonst liest die Stimme des Geräts vor.
