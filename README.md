# What a Lovely World — maritime Geschenk-Webseite

Eine responsive, statische One-Page-Webseite für GitHub Pages. Keine Datenbank, kein Backend und keine laufenden Hostingkosten bei Nutzung von GitHub Pages im kostenlosen Tarif.

## 1. Musik hinzufügen

1. Exportiere dein Stück als MP3.
2. Benenne die Datei exakt `what-a-lovely-world.mp3`.
3. Lege sie in den Ordner `assets/`.
4. Die fertige Struktur muss so aussehen:

```text
what-a-lovely-world/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── what-a-lovely-world.mp3
```

Die Musikdatei ist in diesem Paket noch nicht enthalten. Der Player zeigt bis dahin einen Hinweis an.

## 2. Persönliche Nachricht anpassen

Öffne `index.html` und suche im Abschnitt `A NOTE FROM ME TO YOU` nach diesen beiden Absätzen:

- „Für all die kleinen und großen Abenteuer …“
- „Ich wollte dir etwas schenken …“

Ersetze sie durch deine eigene Widmung. Du kannst auch „Von mir. Für dich.“ anpassen.

## 3. Kostenlos auf GitHub Pages veröffentlichen

1. Melde dich bei GitHub an und erstelle ein neues **Public**-Repository, zum Beispiel `what-a-lovely-world`.
2. Lade alle Dateien und den Ordner `assets` in das Repository hoch (inklusive deiner MP3).
3. Öffne im Repository **Settings → Pages**.
4. Unter **Build and deployment** wählst du **Deploy from a branch**.
5. Als Branch `main` und als Ordner `/(root)` wählen, dann **Save**.
6. Nach dem Deployment findest du die Seite unter:

   `https://DEIN-GITHUB-NAME.github.io/what-a-lovely-world/`

## 4. NFC-Anhänger programmieren

Schreibe die vollständige HTTPS-Adresse deiner veröffentlichten Webseite als **NDEF-URL** auf den NFC-Chip. Ein NTAG213 reicht für eine normale URL in der Regel aus. Teste den Link mit einem iPhone und einem Android-Gerät, bevor du den Anhänger verschenkst.

## Wichtig: Sichtbarkeit & Privatsphäre

GitHub Pages-Webseiten in diesem kostenlosen Setup sind öffentlich erreichbar. Wer die URL kennt oder findet, kann die Seite und die MP3 aufrufen. Eine schwer zu erratende URL ist kein echter Passwortschutz. Lade daher nur Inhalte hoch, die öffentlich abrufbar sein dürfen.

## Anpassungen

- Farben, Typografie, Abstände und Layout: `style.css`
- Texte und Seitenstruktur: `index.html`
- Player-Verhalten: `script.js`
- MP3-Dateipfad: in `index.html` bei `<source src="assets/what-a-lovely-world.mp3">`

Die Schriftarten werden von Google Fonts geladen. Ohne Internetverbindung verwendet die Seite passende lokale Ersatzschriften; die MP3 kann nach dem Laden der Seite abgespielt werden, wenn sie online verfügbar ist.
