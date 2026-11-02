# BUG-04: Powiadomienie pokazuje się tylko po pierwszym wysłaniu formularza kontaktowego

- **Status:** Naprawiony, commit `a9197c6`, retest 2026-11-02
- **Ważność:** Średnia - Może to wpływać na dezorientację użytkownika czy wiadomość się wysłała
- **Powiązany przypadek:** NOT-04
- **Środowisko:** Brave 1.97.56 (Chromium 155.0.8059.40), https://happy-fafik.local, commit 122591d

## Warunki wstępne

1. Dowolny użytkownik, także niezalogowany
2. Wyczyść localstorage

## Kroki do odtworzenia

1. Przejdź na podstronę https://happy-fafik.local/discover-dogs/ (kliknij ikonę łapki w pasku nawigacji na dole)
2. Kliknij dowolnego dostępnego psa
3. Kliknij Umów spacerek
4. Wypełnij formularz
5. Kliknij wyślij
6. Powtórz kroki 3 - 5 jeszcze 2 razy

## Oczekiwany wynik

Po każdym wysłaniu formularza pokazuje się nowe powiadomienie z informacją że wiadomość została wysłana

## Faktyczny wynik

Powiadomienie pokazuje się tylko przy pierwszym wysłaniu formularza

## Dowód

evidence/2026-10-28/BUG-04-not04-evidence.gif

## Analiza

newNotification odrzuca powiadomienie którego treść jest już albo aktywna albo pojawiła się kiedykolwiek wcześniej (zapis w localStorage), komunikat o wysłaniu zapytania ma stałą treść więc powiadomienie pokazuje się tylko przy pierwszym wysłaniu formularza
