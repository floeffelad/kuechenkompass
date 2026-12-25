# NR Küchen · Küchenkompass

Entwicklerübergabe · 14. Dezember 2026 · Quellstand `c6897fa`

[Online-Vorschau](https://nr-kuechenplaner-entwurf.etherealtetra2.chatgpt.site)

Der Küchenkompass führt Interessenten in fünf Schritten zu einer ersten Empfehlung für **PURE**, **PRO** oder **MANUFAKTUR**. Die Ergebnisseite zeigt die Auswahl, die Produktlinie mit Preisangabe und den Kontakt zu Leo Vogel. Der Preisrahmen dient als Orientierung für die Küche. Anschließend kann der Interessent zur Terminanfrage wechseln.

## Prototyp starten

`dist/index.html` im Browser öffnen. HTML, CSS und JavaScript laufen ohne Build-Schritt. Für das Formular Beispieldaten verwenden. Die Projektfotos in der Ergebnisgalerie werden von nr-kuechen.de geladen. Die GitHub-Fassung verwendet Arial für die Bedienoberfläche und Playfair Display für die Preisangabe.

| Datei | Inhalt |
| --- | --- |
| `dist/index.html` | Seitenstruktur und Einstieg |
| `dist/assets/planer.css` | Desktop- und Mobilansicht, Schriften und Drucklayout |
| `dist/assets/planer.js` | Auswahl, Bildvorschau, Formular-Demo und Ergebnisausgabe |
| `dist/assets/projekte.js` | Gepflegte Demo-Referenzen mit Zuordnung und Bildverweisen |
| `dist/assets/` | Lokale Vorschau- und Kartenbilder, Logo, Schriften und Porträt von Leo Vogel |

## Ablauf und Auswahl

| Schritt | Auswahl |
| --- | --- |
| 1 · Stil | Natur & Holz, Dunkel & präzise, Hell & reduziert oder Zeitlos & handwerklich |
| 2 · Raumform | Einzeilig, zweizeilig, L-Form oder U-Form. Optional „Mit Kochinsel“ sowie Dachschrägen, Sichtbalken oder Stützen, Nischen oder Vorsprünge. Die Grundrissvorschau zeigt die gewählte Kombination. |
| 3 · Material und Fronten | Keramik (Dekton), Multiplex, Naturstein, Massivholz oder Edelstahl. Optional Dekorfronten, matte EGGER PerfectSense-Fronten oder exklusive Fronten. |
| 4 · Ausstattung | Durchgang zur Back Kitchen, Muldenlüfter, deckenhohe Küchenschränke, integriertes Licht, grifflos, Griffvarianten, Kücheninsel als Monoblock und besondere Küchengeräte. Optional weitere Wünsche nach Maß. |
| 5 · Kontakt | Zeitplan, optionaler Projekttyp und Kontaktdaten. Der Button „Empfehlung anzeigen“ führt im Prototyp zum Ergebnis im Browser. |

**Abhängigkeiten:** „Kücheninsel als Monoblock“ erscheint bei gewählter Kochinsel und wird bei Abwahl der Insel zurückgesetzt. „Premium-Marken gewünscht“ erscheint innerhalb der gewählten Gerätekachel und wird bei Abwahl der Gerätekachel zurückgesetzt.

## Produktlinie und Preisrahmen

Die Regeln werden von oben nach unten geprüft. Die **erste passende Regel** bestimmt die Produktlinie und die unverbindliche Preisangabe. Die Implementierung steht in `productLines` und `productLineFor` in `dist/assets/planer.js`.

| Vorrang | Bedingung | Produktlinie | Preisangabe |
| --- | --- | --- | --- |
| 1 | Keramik (Dekton) **mit Monoblock** oder **mindestens zwei Manufaktur-Merkmale** | **MANUFAKTUR** | Preis auf Anfrage |
| 2 | Genau ein Manufaktur-Merkmal oder mindestens eines dieser Merkmale: Arbeitsplatte aus **Dekton, Edelstahl oder Massivholz**, **matte PerfectSense-Fronten**, **Durchgang zur Back Kitchen** oder **deckenhohe Küchenschränke** | **PRO** | 25.000–35.000 € |
| 3 | **Multiplex**, sofern keine der vorherigen Regeln greift | **PURE** | 18.000–23.000 € |

### Manufaktur-Merkmale

| Merkmal | Wann es zählt |
| --- | --- |
| **Naturstein** | Als gewähltes Arbeitsplattenmaterial |
| **Monoblock** | Bei gewählter Ausstattung „Kücheninsel als Monoblock“ |
| **Exklusive Fronten** | Bei gewählter Frontausführung „Exklusive Fronten“ |
| **Premium-Marken** | Bei aktivierter Zusatzoption „Premium-Marken gewünscht“ in der Kachel „Besondere Küchengeräte“ |

### Weitere Angaben und Hinweise

| Auswahl | Verwendung |
| --- | --- |
| **Dekorfronten, Muldenlüfter, integriertes Licht, grifflos, Griffvarianten** | Mit PURE vereinbar. Die Linie ergibt sich aus den übrigen Merkmalen. |
| **Besondere Küchengeräte** wie Weinkühlschrank, Dampfgarer oder Wärmeschublade | Der Gerätewunsch erscheint in der Übersicht. Für die Produktlinie zählt die aktivierte Zusatzoption „Premium-Marken gewünscht“. |
| **Maßvariable Schränke** | Auch bei PURE möglich. Die Ausstattungskachel „Deckenhohe Küchenschränke“ erfasst die PRO-Ausführung. |
| **Küchenform und Kochinsel** | Erscheinen im Grundriss und in der Ergebnisübersicht. Für die Produktlinie zählt bei der Insel die Ausführung als Monoblock. |
| **PURE mit U-Form oder zwei Zeilen, jeweils mit Kochinsel** | 18.000–23.000 € als unverbindliche Orientierung für kompakte PURE-Küchen. Ein Hinweis erläutert, dass das Budget je nach Maßen und Umfang darüber liegen kann. |
| **Stil, Zeitplan, Projekttyp und besondere Raumgegebenheiten** | Angaben für die Planung. |
| **Weitere Wünsche nach Maß** | Garderobe, Ankleide, Sitzfenster, Badmöbel und Möbel für den Hauswirtschaftsraum erscheinen in der Ergebnisübersicht. Bei einer Auswahl steht beim Preisrahmen: „Die ausgewählten Maßanfertigungen kalkulieren wir separat.“ |

### Abnahmebeispiele

| Auswahl | Erwartetes Ergebnis |
| --- | --- |
| L-Form mit Kochinsel · Multiplex · Dekorfronten · integriertes Licht | PURE · 18.000–23.000 € |
| U-Form mit Kochinsel · Multiplex · Dekorfronten · Garderobe | PURE · 18.000–23.000 € als Orientierung für kompakte Küchen, mit Hinweis zum Planungsumfang und zur separaten Kalkulation |
| Zweizeilig mit Kochinsel · Multiplex · Dekorfronten | PURE · 18.000–23.000 € als Orientierung für kompakte Küchen, mit Hinweis zum Planungsumfang |
| Multiplex · deckenhohe Küchenschränke | PRO · 25.000–35.000 € |
| Massivholz-Arbeitsplatte · keine Extras | PRO · 25.000–35.000 € |
| Naturstein · matte Fronten | PRO · 25.000–35.000 € |
| Naturstein · exklusive Fronten | MANUFAKTUR · Preis auf Anfrage |
| L-Form mit Kochinsel · Dekton · Monoblock | MANUFAKTUR · Preis auf Anfrage |
| Multiplex · besondere Küchengeräte · Premium-Marken gewünscht | PRO · 25.000–35.000 € |

## Übergang zu Kirby und Make

Der enthaltene Stand simuliert den Formularablauf im Browser. Für den Livebetrieb wird der Küchenkompass in das bestehende Kirby-Layout integriert. Kirby nimmt die Anfrage entgegen, validiert die Eingaben und Auswahlwerte und bestimmt die Produktlinie serverseitig nach denselben Regeln. Von dort gehen eine eindeutige Anfrage-ID, Kontaktdaten, die Auswahl, die Produktlinie und die Preisangabe an das vorhandene Make-Szenario. Die Webhook-URL wird serverseitig konfiguriert.

Make übernimmt die interne Benachrichtigung an das Team und die Bestätigung an den Interessenten. Für die Bestätigung sind Leos Kontaktangaben und, nach Abstimmung des Ausgabeformats, eine bebilderte Planungsübersicht vorgesehen. Die Conversion-Erfassung über Google und Meta wird an die bestätigte Formularannahme im Livebetrieb geknüpft.

Die Ergebnisgalerie verwendet aktuell Demo-Referenzen und ist in der Vorschau aktiv. Für den ersten Live-Stand kann sie über `showProjectExamples = false` ausgeblendet werden. Die spätere Projektzuordnung kann vorhandene Kirby-Kategorien, Material- und Ausstattungsfelder, Hero- und Galeriebilder sowie veröffentlichte Projektbudgets wiederverwenden. Ziel sind bis zu drei nachvollziehbar passende Einzelprojekte.

### Für die Integration benötigt

- Zugriff auf das Kirby-Repository oder ein bereinigter Auszug mit Composer-Dateien, Layout-Snippets und relevanten Blueprints.
- Ein anonymisiertes Beispiel des erwarteten Make-Payloads sowie Angaben zur Kundenbestätigung und zum Umgang mit Anhängen.
- Für die spätere Projektauswahl die Projekt- und Bildblock-Blueprints sowie zwei bis drei bereinigte Projektdateien mit realen Feldschlüsseln und Beispielwerten.

### Prüfung auf der Testumgebung

- Die fünf Schritte auf Desktop und Smartphone durchspielen. Insel und Premium-Marken auswählen und wieder abwählen. Die Ergebnisübersicht muss zur zuletzt gewählten Konfiguration passen.
- Die Preisregeln anhand der Beispiele oben mit der serverseitigen Empfehlung vergleichen.
- Den Versand über Make mit einer Testanfrage prüfen. Dazu interne Benachrichtigung, Kundenbestätigung und Auslösung des Conversion-Events kontrollieren.
