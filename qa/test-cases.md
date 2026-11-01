# Przypadki testowe: Happy Fafik

## Dane testowe

### Psy

| ID  | Imię          | Rozmiar | Płeć   | Waga  | Wiek   | Schronisko | Zdjęcia |
| --- | ------------- | ------- | ------ | ----- | ------ | ---------- | ------- |
| 86  | Testowy Oddie | mały    | samiec | 4 kg  | 3 lata | 52         | 0       |
| 84  | Pixel         | mały    | samiec | 6 kg  | 2 lata | 52         | 1       |
| 80  | Burek         | duży    | samiec | 7 kg  | 4 lata | 52         | 3       |
| 64  | Drops         | mały    | samiec | 5 kg  | 6 lat  | 52         | 3       |
| 59  | Kapsel        | średni  | samiec | 12 kg | 8 lat  | 51         | 2       |
| 55  | Luna          | średni  | samica | 14 kg | 2 lata | 51         | 3       |

### Schroniska

| ID  | Nazwa              | Autor | Psów | Email                     | Lokalizacja |
| --- | ------------------ | ----- | ---- | ------------------------- | ----------- |
| 52  | Leśna Przystań     | 5     | 4    | kontakt@lesnaprzystan.pl  | Mogilany    |
| 51  | Nad Potokiem       | 4     | 2    | nadpotokiem@schronisko.pl | Radziszów   |
| 75  | Pod Orlim Szczytem | 6     | 0    | biuro@podszczytem.pl      | Hel         |

### Szkice (niewidoczne publicznie)

| Obiekt              | ID  | Opis                                                                  |
| ------------------- | --- | --------------------------------------------------------------------- |
| Pies w szkicu       | 87  | Testowy Reksio: średni, samiec, 8 kg, 9 lat, schronisko 52, 1 zdjęcie |
| Schronisko w szkicu | 78  | Słoneczna Polana (Białystok), autor 7, info@slonecznapolana.pl        |

## Przypadki testowe: formularz kontaktowy (walk-request)

| ID    | Technika            | Cel                             | Interfejs | Dane / kroki                                                      | Oczekiwany wynik                         |
| ----- | ------------------- | ------------------------------- | --------- | ----------------------------------------------------------------- | ---------------------------------------- |
| WR-01 | Klasa równoważności | Poprawne zgłoszenie, schron. 52 | API       | POST, dog_id 64, name "Ala", email "ala@test.pl", message "Cześć" | 200, {"ok": true}, mail do schroniska 52 |
| WR-02 | Klasa równoważności | Poprawne zgłoszenie, schron. 51 | API       | j.w., dog_id 59                                                   | 200, {"ok": true}, mail do schroniska 51 |
| WR-03 | Klasa niepoprawna   | Brak imienia                    | API       | name puste                                                        | 400, missing_name                        |
| WR-04 | Klasa niepoprawna   | Zły format emaila               | API       | email "ala@"                                                      | 400, invalid_email                       |
| WR-05 | Klasa niepoprawna   | Pusta wiadomość                 | API       | wiadomość pusta                                                   | 400, missing_message                     |
| WR-06 | Wartość brzegowa    | Wiadomość 1000 znaków           | API       | wiadomość `'ą'` x 1000                                            | 200 (dozwolone)                          |
| WR-07 | Wartość brzegowa    | Wiadomość 1001 znaków           | API       | wiadomość `'ą'` x 1001                                            | 400, message_too_long                    |
| WR-08 | Klasa niepoprawna   | Nieistniejący pies              | API       | dog_id 4                                                          | 404, invalid_dog                         |
| WR-09 | Klasa niepoprawna   | Pies w szkicu                   | API       | dog_id 87 (pies w szkicu)                                         | 404, invalid_dog                         |

## Przypadki testowe: filtry

| ID     | Technika            | Cel                                                        | Interfejs | Dane / kroki                                         | Oczekiwany wynik                                                                    |
| ------ | ------------------- | ---------------------------------------------------------- | --------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
| FIL-01 | Klasa równoważności | Rozmiar "mały" pokazuje tylko małe psy                     | UI        | Otwórz filtry, kliknij rozmiar mały i zastosuj       | Widoczne tylko psy "mały": 86, 84, 64                                               |
| FIL-02 | Klasa równoważności | Rozmiar "średni" pokazuje tylko średnie psy                | UI        | Otwórz filtry, kliknij rozmiar średni i zastosuj     | Widoczne tylko psy "średni": 59, 55                                                 |
| FIL-03 | Klasa równoważności | Rozmiar "duży" pokazuje tylko duże psy                     | UI        | Otwórz filtry, kliknij rozmiar duży i zastosuj       | Widoczny tylko pies "duży": 80                                                      |
| FIL-04 | Klasa równoważności | Płeć "samiec" pokazuje tylko samce                         | UI        | Otwórz filtry, kliknij płeć samiec i zastosuj        | Widoczne wszystkie samce (86, 84, 80, 64, 59); brak psa 55                          |
| FIL-05 | Klasa równoważności | Płeć "samica" pokazuje tylko samice                        | UI        | Otwórz filtry, kliknij płeć samica i zastosuj        | Widoczna tylko samica: 55                                                           |
| FIL-06 | Wartość brzegowa    | Waga min = 12; pies 12 kg jest widoczny (granica włącznie) | UI        | Otwórz filtry, wpisz waga min 12 i zastosuj          | Widoczne: 59 (12 kg), 55 (14 kg); pozostałe znikają                                 |
| FIL-07 | Wartość brzegowa    | Waga min = 13; pies 12 kg znika                            | UI        | Otwórz filtry, wpisz waga min 13 i zastosuj          | Pies 59 (12 kg) znika; widoczny tylko 55                                            |
| FIL-08 | Wartość brzegowa    | Waga max = 14; pies 14 kg jest widoczny (granica włącznie) | UI        | Otwórz filtry, wpisz waga max 14 i zastosuj          | Pies 55 (14 kg) widoczny; razem z nim wszystkie pozostałe (wszystkie ważą do 14 kg) |
| FIL-09 | Wartość brzegowa    | Waga max = 13; pies 14 kg znika                            | UI        | Otwórz filtry, wpisz waga max 13 i zastosuj          | Pies 55 (14 kg) znika; pozostałe psy widoczne                                       |
| FIL-10 | Wartość brzegowa    | Wiek min = 6; pies 6 lat jest widoczny                     | UI        | Otwórz filtry, wpisz wiek min 6 i zastosuj           | Widoczne: 64 (6 lat), 59 (8 lat); pozostałe znikają                                 |
| FIL-11 | Wartość brzegowa    | Wiek max = 5; pies 6 lat znika                             | UI        | Otwórz filtry, wpisz wiek max 5 i zastosuj           | Psy 64 i 59 znikają; widoczne 86, 84, 80, 55                                        |
| FIL-12 | Przejścia stanów    | Przycisk resetuj czyści filtry                             | UI        | Otwórz filtry z aktywnymi filtrami i kliknij resetuj | Pola filtrów są puste, wraca pełna lista psów, znika kropka aktywnych filtrów       |

## Przypadki testowe: polubienia i odrzucenia

| ID     | Technika            | Cel                                                      | Interfejs | Dane / kroki                                                       | Oczekiwany wynik                                                                  |
| ------ | ------------------- | -------------------------------------------------------- | --------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| LIK-01 | Klasa równoważności | Dodanie psa do polubionych                               | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem serca    | Pies, którego polubiłeś, pokazuje się w archiwum w zakładce polubione             |
| LIK-02 | Klasa równoważności | Dodanie psa do odrzuconych                               | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem X        | Pies, którego odrzuciłeś, pokazuje się w archiwum w zakładce odrzucone            |
| LIK-03 | Przejścia stanów    | Polubienie odrzuconego psa, pies znika z odrzuconych     | UI        | Przejdź do archiwum psów, kliknij odrzuconego psa, następnie polub | Polubiony pies znika z zakładki odrzucone i pokazuje się w polubione              |
| LIK-04 | Przejścia stanów    | Odrzucenie polubionego psa, pies znika z polubionych     | UI        | Przejdź do archiwum, kliknij polubionego psa, następnie odrzuć     | Odrzucony pies znika z zakładki polubione i pokazuje się w odrzucone              |
| LIK-05 | Klasa równoważności | Odrzucony pies znika z "nowe pieski"                     | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem X        | Odrzucony pies nie pokazuje się na stronie discover-dogs w "nowe pieski"          |
| LIK-06 | Klasa równoważności | Polubiony pies znika z "nowe pieski"                     | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem serca    | Polubiony pies nie pokazuje się na stronie discover-dogs w "nowe pieski"          |
| LIK-07 | Klasa równoważności | Puste archiwum pokazuje komunikat o aktualnym braku psów | UI        | Wyczyść localstorage i przejdź do archiwum psów                    | Zarówno w zakładce polubione, jak i odrzucone pokazuje się komunikat o braku psów |

## Przypadki testowe: nawigacja

| ID     | Technika            | Cel                                                        | Interfejs | Dane / kroki                                            | Oczekiwany wynik                                                                 |
| ------ | ------------------- | ---------------------------------------------------------- | --------- | ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| NAV-01 | Klasa równoważności | Przejście do podstrony z archiwum schronisk                | UI        | Kliknij guzik w nawigacji oznaczony domkiem             | Otwiera się podstrona z archiwum schronisk, widoczne są dostępne schroniska      |
| NAV-02 | Klasa równoważności | Przejście do podstrony z archiwum psów                     | UI        | Kliknij guzik w nawigacji oznaczony pieskiem            | Otwiera się podstrona z archiwum piesków, widoczne są pieski odrzucone/polubione |
| NAV-03 | Klasa równoważności | Przejście do podstrony discover-dogs                       | UI        | Kliknij guzik w nawigacji oznaczony łapką               | Otwiera się podstrona z nowymi pieskami do przejrzenia                           |
| NAV-04 | Klasa równoważności | Przejście do podstrony how-it-works                        | UI        | Kliknij guzik w nawigacji oznaczony pytajnikiem         | Otwiera się podstrona z instrukcją, jak przebiega proces adopcji                 |
| NAV-05 | Klasa równoważności | Przejście do podstrony logowania                           | UI        | Kliknij guzik w nawigacji oznaczony ludzikiem           | Otwiera się podstrona umożliwiająca zalogowanie do aplikacji                     |
| NAV-06 | Klasa równoważności | Włączenie modalu filtrów                                   | UI        | Kliknij guzik w nagłówku z ikoną suwaków                | Otwiera się modal z filtrami                                                     |
| NAV-07 | Klasa równoważności | Włączenie modalu powiadomień                               | UI        | Kliknij guzik w nagłówku z ikoną dzwoneczka             | Otwiera się modal z powiadomieniami                                              |
| NAV-08 | Przejścia stanów    | Przejście z archiwum schronisk na stronę schroniska        | UI        | W archiwum schronisk kliknij kartę dowolnego schroniska | Otwiera się strona schroniska o tej samej nazwie co kliknięta karta              |
| NAV-09 | Przejścia stanów    | Karta psa na stronie schroniska → ten pies w discover-dogs | UI        | Strona schroniska 51 (2 psy), klik karty 2. psa         | discover-dogs, ten sam pies, nagłówek "Pieski schroniska:"                       |
| NAV-10 | Przejścia stanów    | Karta psa w polubionych → ten pies w discover-dogs         | UI        | Polub psa, archiwum, zakładka polubione, klik karty     | discover-dogs, ten sam pies, nagłówek "Polubione pieski:"                        |
| NAV-11 | Klasa równoważności | Logo → discover-dogs                                       | UI        | Na innej stronie klik logo                              | discover-dogs, nagłówek "Nowe pieski:"                                           |
| NAV-12 | Klasa niepoprawna   | Podgląd szkicu schroniska nie daje 404                     | UI        | wp-admin: szkic schroniska 78 → Podgląd                 | Komunikat lub archiwum, nie 404                                                  |
| NAV-13 | Klasa niepoprawna   | Nieistniejący adres → czytelne 404                         | UI        | Wejdź na /shelter/nie-ma-takiego/                       | Strona 404 w stylu aplikacji, brak błędów w konsoli                              |

## Przypadki testowe: zdjęcia psów

| ID     | Technika            | Cel                                                 | Interfejs | Dane / kroki                                                                       | Oczekiwany wynik                                                                              |
| ------ | ------------------- | --------------------------------------------------- | --------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| IMG-01 | Klasa równoważności | Zdjęcia są przypisane do właściwych psów            | UI        | Przejdź na stronę schroniska 51 (Nad Potokiem: samiec 59 i samica 55), bez filtrów | Psy 59 i 55 mają swoje zdjęcia (zgodne z mediami przypisanymi w wp-admin)                     |
| IMG-02 | Klasa równoważności | Po filtrze samiec zdjęcia pasują do właściwych psów | UI        | Przejdź na stronę schroniska 51, przefiltruj wynik według samiec                   | Widoczny tylko pies 59 (Kapsel) z własnym zdjęciem                                            |
| IMG-03 | Klasa równoważności | Po filtrze samica zdjęcia pasują do właściwych psów | UI        | Przejdź na stronę schroniska 51, przefiltruj wynik według samica                   | Widoczna tylko suczka 55 (Luna) z własnym zdjęciem                                            |
| IMG-04 | Klasa równoważności | 1 zdjęcie wyświetla się poprawnie                   | UI        | Przejdź do discover-dogs i wyświetl psa 84 (Pixel, 1 zdjęcie)                      | Jedno zdjęcie, brak błędów w konsoli                                                          |
| IMG-05 | Klasa równoważności | Kilka zdjęć w Swiperze                              | UI        | Wyświetl na podstronie discover-dogs psa 64 (Drops), przewiń swiper                | 3 slajdy, różne zdjęcia jednego psa                                                           |
| IMG-06 | Wartość brzegowa    | Pies bez zdjęć: czarne tło                          | UI        | Przejdź do discover-dogs i wyświetl psa 86 (Testowy Oddie, 0 zdjęć)                | Czarne tło, brak błędów w konsoli                                                             |
| IMG-07 | Przejścia stanów    | Zdjęcia pasują do psów po zmianie zakładki          | UI        | Polub psa 64, odrzuć psa 59. Archiwum psów: polubione → odrzucone → polubione      | Polubione: tylko 64 z jego zdjęciem. Odrzucone: tylko 59 z jego zdjęciem. Po powrocie to samo |

## Przypadki testowe: powiadomienia

| ID     | Technika            | Cel                                                                                 | Interfejs | Dane / kroki                                                                                                            | Oczekiwany wynik                                                                                           |
| ------ | ------------------- | ----------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| NOT-01 | Klasa równoważności | Pierwsze polubienie dodaje powiadomienie                                            | UI        | Wyczyść localstorage, polub psa                                                                                         | Pokazuje się czerwona kropka przy powiadomieniach, po kliknięciu dzwonka dostępny wpis "Polubiono pieska!" |
| NOT-02 | Przejścia stanów    | Zamknięcie powiadomień czyści listę powiadomień                                     | UI        | Musi być dostępne powiadomienie (czerwona kropka), otwórz powiadomienia, następnie zamknij guzikiem X i otwórz ponownie | Lista powiadomień jest pusta                                                                               |
| NOT-03 | Klasa równoważności | Powiadomienie jest nadal aktywne (czerwona kropka przy dzonku w prawym górnym rogu) | UI        | Wyczyść localstorage, polub psa, odśwież stronę                                                                         | Powiadomienie jest nadal dostępne na liście powiadomień                                                    |
| NOT-04 | Klasa równoważności | Każde wysłanie formularza daje powiadomienie                                        | UI        | Kliknij w psa na stronie discover-dogs, kliknij "umów spacerek", wyślij poprawnie wypełniony formularz 3 razy           | Każdorazowo po wysłaniu formularza pojawia się nowe powiadomienie potwierdzające wysłanie                  |
