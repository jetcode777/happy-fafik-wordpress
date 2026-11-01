# BUG-01: Otwarcie podglądu szkica przekierowuje do nieistniejącej strony

- **Status:** Otwarty
- **Ważność:** Niska - dotyczy tylko użytkownika zalogowanego jako admin
- **Powiązany przypadek:** NAV-12
- **Środowisko:** Brave 1.97.56 (Chromium 155.0.8059.40), https://happy-fafik.local, commit 122591d

## Warunki wstępne
1. Użytkownik zalogowany jako admin
2. schronisko ze statusem szkic w panelu wp

## Kroki do odtworzenia
1. Wejdź w panel admina do zakładki shelters
2. Kliknij preview dla schroniska oznaczonego jako draft

## Oczekiwany wynik
Komunikat o szkicu, lub wyświetlenie archiwum schronisk(https://happy-fafik.local/shelter/)

## Faktyczny wynik
Przekierowanie na nieistniejącą stronę https://happy-fafik.local/archive-shelter.html, załadowanie strony startowej z index.php

## Dowód
evidence/2026-10-28/BUG-01-nav12-evidence.gif

## Analiza

Schronisko ze statusem draft nie istnieje w api jako dostępne schronisko, więc następuje przekierowanie do https://happy-fafik.local/archive-shelter.html