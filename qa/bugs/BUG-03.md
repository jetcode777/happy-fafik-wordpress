# BUG-03: Po filtrze na stronie schroniska pies ma zdjęcie innego psa

- **Status:** Naprawiony, commit `e77d3da`, retest 2026-11-02
- **Ważność:** Wysoka - Użytkownik widzi psa z niepoprawnym zdjęciem, co wprowadza użytkownika w błąd
- **Powiązany przypadek:** IMG-03
- **Środowisko:** Brave 1.97.56 (Chromium 155.0.8059.40), https://happy-fafik.local, commit 122591d

## Warunki wstępne

Dowolny użytkownik, także niezalogowany

## Kroki do odtworzenia

1. Przejdź na podstronę https://happy-fafik.local/shelter/ (kliknij ikonę domku w pasku nawigacji na dole)
2. Kliknij schronisko id 51 (nad potokiem)
3. Otwórz filtry
4. Wybierz płeć samica
5. Kliknij zastosuj

## Oczekiwany wynik

Wyświetla się tylko pies 55 (Luna) z przypisanym jej zdjęciem zgodnym z mediami przypisanymi w wp-admin

## Faktyczny wynik

Wyświetla się tylko pies 55 (Luna) jednak ze zdjęciem psa 59 (Kapsel)

## Dowód

evidence/2026-10-28/BUG-03-img03-evidence.gif

## Analiza

Zdjęcia do psów dopasowywane są po indeksie, a aktywne filtry zmieniają indeksowanie psów
