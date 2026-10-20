# Przypadki testowe: formularz kontaktowy (walk-request)

| ID    | Technika          | Cel                             | Interfejs | Dane / kroki                                                      | Oczekiwany wynik                         |
| ----- | ----------------- | ------------------------------- | --------- | ----------------------------------------------------------------- | ---------------------------------------- |
| WR-01 | Klasa poprawna    | Poprawne zgłoszenie, schron. 52 | API       | POST, dog_id 64, name "Ala", email "ala@test.pl", message "Cześć" | 200, {"ok": true}, mail do schroniska 52 |
| WR-02 | Klasa poprawna    | Poprawne zgłoszenie, schron. 51 | API       | j.w., dog_id 59                                                   | 200, {"ok": true}, mail do schroniska 51 |
| WR-03 | Klasa niepoprawna | Brak imienia                    | API       | name puste                                                        | 400, missing_name                        |
| WR-04 | Klasa niepoprawna | Zły format emaila               | API       | email "ala@"                                                      | 400, invalid_email                       |
| WR-05 | Klasa niepoprawna | Pusta wiadomość                 | API       | wiadomość pusta                                                   | 400, missing_message                     |
| WR-06 | Wartość brzegowa  | Wiadomość 1000 znaków           | API       | wiadomość o długości 1000                                         | 200 (dozwolone)                          |
| WR-07 | Wartość brzegowa  | Wiadomość 1001 znaków           | API       | wiadomość o długości 1001                                         | 400, message_too_long                    |
| WR-08 | Klasa niepoprawna | Nieistniejący pies              | API       | dog_id 4                                                          | 404, invalid_dog                         |
| WR-09 | Klasa niepoprawna | Pies w szkicu                   | API       | dog_id szkicu                                                     | 404, invalid_dog                         |

# Przypadki testowe: filtry

| ID     | Technika            | Cel                                                       | Interfejs | Dane / kroki                                          | Oczekiwany wynik                                    |
| ------ | ------------------- | --------------------------------------------------------- | --------- | ----------------------------------------------------- | --------------------------------------------------- |
| FIL-01 | Klasa równoważności | Rozmiar "mały" pokazuje tylko małe psy                    | UI        | Otwórz filtry, kliknij rozmiar mały i zastosuj        | Wyświetlają się tylko psy z rozmiarem "mały"        |
| FIL-02 | Klasa równoważności | Rozmiar "średni" pokazuje tylko średnie psy               | UI        | Otwórz filtry, kliknij rozmiar średni i zastosuj      | Wyświetlają się tylko psy z rozmiarem "średni"      |
| FIL-03 | Klasa równoważności | Rozmiar "duży" pokazuje tylko duże psy                    | UI        | Otwórz filtry, kliknij rozmiar duży i zastosuj        | Wyświetlają się tylko psy z rozmiarem "duży"        |
| FIL-04 | Klasa równoważności | Płeć "samiec" pokazuje tylko samce                        | UI        | Otwórz filtry, kliknij płeć samiec i zastosuj         | Wyświetlają się tylko psy posiadające płeć "samiec" |
| FIL-05 | Klasa równoważności | Płeć "samica" pokazuje tylko samice                       | UI        | Otwórz filtry, kliknij płeć samica i zastosuj         | Wyświetlają się tylko psy posiadające płeć "samica" |
| FIL-06 | Wartość brzegowa    | Waga min = 12; pies 12kg jest widoczny (granica włącznie) | UI        | Otwórz filtry, wpisz waga min 12 i zastosuj           | Pies z wagą 12 kg jest widoczy                      |
| FIL-07 | Wartość brzegowa    | Waga min = 13; pies 12kg znika                            | UI        | Otwórz filtry, wpisz waga min 13 i zastosuj           | Pies z wagą 12kg znika                              |
| FIL-08 | Wartość brzegowa    | Waga max = 14; pies 14kg jest widoczny (granica włącznie) | UI        | Otwórz filtry, wpisz waga max 14 i zastosuj           | Pies z wagą 14kg jest widoczny                      |
| FIL-09 | Wartość brzegowa    | Waga max = 13; pies 14kg znika                            | UI        | Otwórz filtry, wpisz waga max 13 i zastosuj           | Pies z wagą 14kg znika                              |
| FIL-10 | Wartość brzegowa    | Wiek min = 6; pies 6lat jest widoczny                     | UI        | Otwórz filtry, wpisz wiek min 6 i zastosuj            | Pies z wiekiem 6lat jest widoczny                   |
| FIL-11 | Wartość brzegowa    | Wiek max = 5; pies 6lat znika                             | UI        | Otwórz filtry, wpisz wiek max 5 i zastosuj            | Pies z wiekem 6lat znika                            |
| FIL-12 | Przejście stanów    | Przycisk resetuj czyści filtry                            | UI        | Otwórz filtry z aktywnymi filtrami, i kliknij resetuj | Formularz z filtrami jest czyszczony                |

# Przypadki testowe: polubienia i odrzucenia

| ID     | Technika         | Cel                                                      | Interfejs | Dane / kroki                                                       | Oczekiwany wynik                                                             |
| ------ | ---------------- | -------------------------------------------------------- | --------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| LIK-01 | Klasa poprawna   | Dodanie psa do polubionych                               | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem serca    | Pies, którego polubiłeś pokazuje sie w archiwum w zakładce polubione         |
| LIK-02 | Klasa poprawna   | Dodanie psa do odrzuconych                               | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem X        | Pies, którego odrzuciłeś pokazuje sie w archiwum z zakładce odrzucone        |
| LIK-03 | Przejście stanów | Polubienie odrzuconego psa, pies znika z odrzuconych     | UI        | Przejdź do archiwum psów, kliknij odrzuconego psa, następnie polub | Polubiony pies znika z zakładki odrzucone i pokazuje sie w polubione         |
| LIK-04 | Przejście stanów | Odrzucenie polubionego psa, pies znika z polubioncyh     | UI        | Przejdź do archiwum kliknij polubionego psa, następnie odrzuć      | Odrzucony pies znika z zakładki polubione i pokazuje sie w odrzucone         |
| LIK-05 | Klasa poprawna   | Odrzucony pies znika z "nowe pieski"                     | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem X        | Odrzucony pies nie pokazuje sie na stronie discover-dogs w "nowe pieski"     |
| LIK-06 | Klasa poprawna   | Polubiony znika z "nowe pieski"                          | UI        | Na stronie discover-dogs kliknij guzik oznaczony symbolem serca    | Polubiony pies nie pokazuje sie na stronie discover-dogs w "nowe pieski"     |
| LIK-07 | Klasa poprawna   | Puste archiwum pokazuje komunikat o aktualnym braku psów | UI        | Wyczyść localstorage i przejdź do archiwum psów                    | Zarówno w zakładce polubione i odrzucone pokazuje sie komunikat o braku psów |

# Przypadki testowe: Nawigacja

| ID     | Technika          | Cel                                                        | Interfejs | Dane / kroki                                            | Oczekiwany wynik                                                                 |
| ------ | ----------------- | ---------------------------------------------------------- | --------- | ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| NAV-01 | Klasa poprawna    | Przejście do podstrony z archiwum schronisk                | UI        | Kliknij guzik w nawigacji oznaczony domkiem             | Otwiera się podstrona z archiwum schronisk, widoczne są dostępne schroniska      |
| NAV-02 | Klasa poprawna    | Przejście do podstrony z archiwum psów                     | UI        | Kliknij guzik w nawigacji oznaczony pieksiem            | Otwiera się podstrona z archiwum piesków, widoczne są pieski odrzucone/polubione |
| NAV-03 | Klasa poprawna    | Przejście do podstrony discover-dogs                       | UI        | Kliknij guzik w nawigazji oznaczony łapką               | Otwiera się podstrona z nowymi pieskami do przejrzenia                           |
| NAV-04 | Klasa poprawna    | Przejście do podstrony how-it-works                        | UI        | Kliknij guzik w nawigacji oznaczony pytajnikiem         | Otwiera się podstrona z instrukcją jak przebiega proces adopcji                  |
| NAV-05 | Klasa poprawna    | Pzejście do podstrony logowania                            | UI        | Kliknij guzik w nawigacji oznaczony ludzikiem           | Otwiera się podstrona umożliwiająca zalogowanie do aplikacji                     |
| NAV-06 | Klasa poprawna    | Włączenie modalu filtrów                                   | UI        | Kliknij guzik w nagłówku z ikoną suwaków                | Otwiera się modal z filtrami                                                     |
| NAV-07 | Klasa poprawna    | Włączenie modalu powiadomień                               | UI        | Kliknij guzik w nagłówku z ikoną dzwoneczka             | Otwiera się modal z powiadomieniami                                              |
| NAV-08 | Przejście stanów  | Przejście z archiwum schronisk na stronę schroniska        | UI        | W archiwum schronisk kliknij kartę dowolnego schroniska | Otwiera się strona schroniska o tej samej nazwie co kliknięta karta              |
| NAV-09 | Przejścia stanów  | Karta psa na stronie schroniska → ten pies w discover-dogs | UI        | Strona schroniska (min. 2 psy), klik karty 2. psa       | discover-dogs, ten sam pies, nagłówek "Pieski schroniska:"                       |
| NAV-10 | Przejścia stanów  | Karta psa w polubionych → ten pies w discover-dogs         | UI        | Polub psa, archiwum, zakładka polubione, klik karty     | discover-dogs, ten sam pies, nagłówek "Polubione pieski:"                        |
| NAV-11 | Klasa równoważn.  | Logo → discover-dogs                                       | UI        | Na innej stronie klik logo                              | discover-dogs, nagłówek "Nowe pieski:"                                           |
| NAV-12 | Klasa niepoprawna | Podgląd szkicu schroniska nie daje 404                     | UI        | wp-admin: szkic schroniska → Podgląd                    | Komunikat lub archiwum, nie 404                                                  |
| NAV-13 | Klasa niepoprawna | Nieistniejący adres → czytelne 404                         | UI        | Wejdź na /shelter/nie-ma-takiego/                       | Strona 404 w stylu aplikacji, brak błędów w konsoli                              |

# Przypadki testowe: Zdjęcia psów

| ID     | Technika         | Cel                                                 | Interfejs | Dane / kroki                                                                                                       | Oczekiwany wynik                                                                              |
| ------ | ---------------- | --------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| IMG-01 | Klasa poprawna   | Zdjęcia są przypisane do właściwych psów            | UI        | Przejdź na strone schroniska(schronisko musi mieć przynajmniej 2 psy różnej płci)                                  | psy mają przypisane właściwe zdjęcia                                                          |
| IMG-02 | Klasa poprawna   | Po filtrze samiec zdjęcia pasują do właściwych psów | UI        | Przejdź na strone schroniska(schronisko musi mieć przynajmniej 2 psy różnej płci), przefiltruj wynik według samiec | pokazuje się samiec z właściwym zdjęciem                                                      |
| IMG-03 | Klasa poprawna   | Po filtrze samica zdjęcia pasują do właściwych psów | UI        | Przejdź na strone schroniska(schronisko musi mieć przynajmniej 2 psy różnej płci), przefiltruj wynik według samica | pokazuje się samica z właściwym zdjęciem                                                      |
| IMG-04 | Klasa równoważn. | 1 zdjęcie wyświetla się poprawnie                   | UI        | Utórz psa testowego z jednym zdjęciem w panelu admina, przejdź do disover-dogs                                     | Jedno zdjęcie, brak błędów w konsoli                                                          |
| IMG-05 | Klasa równoważn. | Kilka zdjęć w Swiperze                              | UI        | Wyświetl na podstrownie discover-dogs psa z id 64, przewiń swiper                                                  | 3 slajdy, różne zdjęcia jednego psa                                                           |
| IMG-06 | Wartość brzegowa | Pies bez zdjęć: czarne tło                          | UI        | Utwórz psa testowego bez zdjęć w panelu admina, przejdź do discover-dogs                                           | Czarne tło, brak błędów w konsoli                                                             |
| IMG-07 | Przejścia stanów | Zdjęcia pasują do psów po zmianie zakładki          | UI        | Polub psa 64, odrzuć psa 59. Archiwum psów: polubione → odrzucone → polubione                                      | Polubione: tylko 64 z jego zdjęciem. Odrzucone: tylko 59 z jego zdjęciem. Po powrocie to samo |

# Przypadki testowe: Powiaomienia

| ID     | Technika         | Cel                                             | Interfejs | Dane / kroki                                                                                                           | Oczekiwany wynik                                                                               |
| ------ | ---------------- | ----------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| NOT-01 | Klasa równoważna | Pierwsze polubienie dodaje powiadomienie        | UI        | Wyczyść localstorage, polub psa                                                                                        | Pokazuje się czerwona kropka przy powiadomieniach, po kliknięciu dzwonka dosępne powiadomienie |
| NOT-02 | Przejście stanów | Zamknięcie powiadomień czyści listę powiadomień | UI        | Musi być dostępne powiadomienie(czerwona kropka), otwórz powiadomienia, następnie zamknij guzikiem X i otwórz ponownie | Lista powiadomień jest pusta                                                                   |
| NOT-03 | Klasa równoważna | Powiadomienie dostępne po odświeżeniu           | UI        | Wyszyść localstorage, polub psa, odśwież stronę                                                                        | Powiadomienie jest nadal dostępne na liście powiadomień                                        |
| NOT-04 | Klasa równoważna | Każdorazowe powiadomienie                       | UI        | Kliknij w psa na stronie discover-dogs, kliknij "umów spacerek", wyślij poprawnie wypełniony formularz 3 razy          | Każdorazowo po wysłaniu formularza pojawia się nowe powiadomienie potwierdzające wysłanie      |
