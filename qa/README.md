# QA: Happy Fafik

Dokumentacja ręcznych testów aplikacji Happy Fafik: przypadki testowe, wyniki kolejnych przebiegów, zgłoszone błędy i dowody. Testowany był zarówno interfejs użytkownika (UI), jak i komunikacja przez API. Rodzaj testu jest oznaczony w kolumnie **Interfejs** w pliku `test-cases.md`.

## Spis treści

- [Struktura folderu](#struktura-folderu)
- [Konwencje](#konwencje)
- [Zastosowane techniki](#zastosowane-techniki)
- [Przebiegi i wyniki](#przebiegi-i-wyniki)
- [Środowisko i narzędzia](#środowisko-i-narzędzia)
- [Jak powtórzyć testy](#jak-powtórzyć-testy)

## Struktura folderu

| Element                                | Zawartość                                                                                          |
| -------------------------------------- | -------------------------------------------------------------------------------------------------- |
| [`test-cases.md`](test-cases.md)       | Dane testowe oraz przypadki testowe z oczekiwanym wynikiem                                         |
| [`runs/`](runs/)                       | Przeprowadzone przebiegi testów wraz z rzeczywistymi wynikami                                      |
| [`bugs/`](bugs/)                       | Zgłoszone błędy znalezione podczas testowania, z tabelą statusów w [`bugs/README.md`](bugs/README.md) |
| [`evidence/`](evidence/)               | Dowody (zrzuty ekranu i nagrania GIF) dokumentujące nieprawidłowe działanie oraz wyniki retestów  |

## Konwencje

### Przypadki testowe

| Prefiks | Zakres                                                       | Przypadków |
| ------- | ------------------------------------------------------------ | ---------- |
| `WR`    | API formularza kontaktu ze schroniskami (walk-request)       | 9          |
| `FIL`   | Działanie filtrów i zwracane wyniki                          | 12         |
| `LIK`   | Polubienie i odrzucenie psa                                  | 7          |
| `NAV`   | Nawigacja po aplikacji                                       | 13         |
| `IMG`   | Poprawność ładowania zdjęć z backendu                        | 7          |
| `NOT`   | Powiadomienia dostępne w aplikacji                           | 4          |

### Wyniki testów

| Wynik          | Znaczenie                                  |
| -------------- | ------------------------------------------ |
| `OK`           | Test przeszedł pomyślnie                   |
| `FAIL`         | Test nie przeszedł                         |
| `Nie wykonano` | Test pominięty w danym przebiegu           |

### Błędy

**Cykl życia:** `Otwarty` → `Naprawiony` (z numerem commitu i datą retestu). Pełna legenda statusów i ważności znajduje się w [`bugs/README.md`](bugs/README.md).

**Ważność:**

| Poziom      | Znaczenie                                                                                |
| ----------- | ---------------------------------------------------------------------------------------- |
| Krytyczna   | Aplikacja nie działa                                                                     |
| Wysoka      | Niepoprawne działanie kluczowej funkcji                                                  |
| Średnia     | Funkcja działa z ograniczeniem lub może wprowadzać użytkownika w błąd                    |
| Niska       | Kosmetyka albo błąd występujący rzadko, w specyficznych warunkach, bez wpływu na działanie |

### Zasada archiwizacji

Wyniki starych przebiegów nie są nadpisywane. Każdy nowy przebieg (w tym retest) to nowy plik i nowy commit, a w nagłówku pliku zapisana jest wersja kodu, której dotyczy.

## Zastosowane techniki

| Technika               | Przykład                                                                                        |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| Klasa równoważności    | **WR-01**: wszystkie dane poprawne, formularz przechodzi walidację i zostaje wysłany             |
| Klasa niepoprawna      | **WR-03**: brak imienia uniemożliwia wysłanie wiadomości                                        |
| Wartości brzegowe      | **WR-06 / WR-07**: wiadomość 1000 znaków jest przyjęta, a 1001 znaków zostaje odrzucona          |
| Przejścia stanów       | **NOT-02**: zamknięcie okna powiadomień czyści listę aktywnych powiadomień                      |

## Przebiegi i wyniki

| Data       | Zakres                                                                           | Przypadków | OK | FAIL | Nie wykonano | Wersja kodu | Plik                                        |
| ---------- | -------------------------------------------------------------------------------- | ---------- | -- | ---- | ------------ | ----------- | ------------------------------------------- |
| 2026-10-19 | Formularz kontaktowy (walk-request), API                                         | 9          | 9  | 0    | 0            | `ac0c363`   | [2026-10-19.md](runs/2026-10-19.md)         |
| 2026-10-28 | Pełny przebieg: formularz, filtry, polubienia, nawigacja, zdjęcia, powiadomienia | 52         | 48 | 4    | 0            | `122591d`   | [2026-10-28.md](runs/2026-10-28.md)         |
| 2026-11-02 | Retest BUG-03 i regresja: zdjęcia psów                                           | 7          | 7  | 0    | 0            | `e77d3da`   | [2026-11-02.md](runs/2026-11-02.md)         |
| 2026-11-02 | Retest BUG-04: powiadomienia                                                     | 4          | 4  | 0    | 0            | `a9197c6`   | [2026-11-02_NOT.md](runs/2026-11-02_NOT.md) |

### Znalezione błędy

Zgłoszono 4 błędy: 2 naprawione i zretestowane (BUG-03, BUG-04) oraz 2 otwarte o niskiej ważności (BUG-01, BUG-02). Szczegóły w [`bugs/README.md`](bugs/README.md).

## Środowisko i narzędzia

- **Środowisko:** https://happy-fafik.local, Brave 1.97.56 (Chromium 155.0.8059.40), Windows 11, WordPress 7.1.2, PHP 8.2
- **Narzędzia:** Postman (testy API), Mailpit (sprawdzanie wiadomości z formularza), ScreenToGif (nagrania do dowodów)

## Jak powtórzyć testy

1. Uruchom Local z działającą stroną `happy-fafik.local`.
2. Uruchom Mailpit w Local.
3. Odtwórz dane testowe z początku [`test-cases.md`](test-cases.md). Identyfikatory psów i schronisk zależą od bazy danych, więc na świeżej instalacji trzeba je odtworzyć albo podstawić własne.
