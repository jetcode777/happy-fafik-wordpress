# BUG-02: Nieistniejący adres wyświetla stronę startową zamiast komunikatu o błędzie

- **Status:** Otwarty
- **Ważność:** Niska - nie wpływa na działanie, ale może wprowadzać użytkownika w konsternacje
- **Powiązany przypadek:** NAV-13, BUG-01
- **Środowisko:** Brave 1.97.56 (Chromium 155.0.8059.40), https://happy-fafik.local, commit 122591d

## Warunki wstępne
Dowolny użytkownik, także niezalogowany


## Kroki do odtworzenia
1. Wejdź na dowolny nieistniejący adres np. https://happy-fafik.local/shelter/nie-ma-takiego

## Oczekiwany wynik
Pod adresem pozostaje wpisany URL, a użytkownik widzi czytelną stronę błędu 404 w stylu aplikacji (z komunikatem i linkiem powrotnym)

## Faktyczny wynik
Adres w pasku URL się nie zmienia, wyświetlana jest strona startowa (index.php), brak jakiejkolwiek informacji o błędzie, kod odpowiedzi z serwera 404

## Dowód
evidence/2026-10-28/BUG-02-nav13-evidence.gif

## Analiza
Brak pliku 404 więc ładowany jest plik index.php