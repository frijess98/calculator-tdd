# Calculator – TDD Showcase

Taschenrechner-Projekt als Showcase für Test-Driven Development.  
Gebaut mit Vanilla JS und Vitest.

## Starten

npm install
npm test
npm run test:coverage

## Testabdeckung

| Funktion   | Getestete Cases                             |
| ---------- | ------------------------------------------- |
| add        | positiv, negativ, Null, Kommazahlen         |
| subtract   | normaler Fall, negatives Ergebnis, von Null |
| multiply   | positiv, mit Null, negativ × negativ        |
| divide     | normal, Komma, Division by zero, 0 ÷ Zahl   |
| percentage | normaler Fall, Division by zero             |

## Teststrategie

Äquivalenzklassen: Jede Funktion wird mit gültigen Werten,  
Grenzwerten und ungültigen Eingaben getestet.  
Externe Abhängigkeiten werden gemockt (hier nicht nötig,  
alle Funktionen sind pure).

## Testabdeckung

![Coverage Report](images/coverage.png)
