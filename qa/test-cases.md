# Przypadki testowe: formularz kontaktowy (walk-request)


| ID    | Technika            | Cel                             |Interfejs | Dane / kroki                                                        | Oczekiwany wynik                         |
|-------|---------------------|---------------------------------|----------|---------------------------------------------------------------------|------------------------------------------|
| WR-01 | Klasa poprawna      | Poprawne zgłoszenie, schron. 52 | API      | POST, dog_id 64, name "Ala", email "ala@test.pl", message "Cześć"   | 200, {"ok": true}, mail do schroniska 52 |
| WR-02 | Klasa poprawna      | Poprawne zgłoszenie, schron. 51 | API      | j.w., dog_id 59                                                     | 200, {"ok": true}, mail do schroniska 51 |
| WR-03 | Klasa niepoprawna   | Brak imienia                    | API      | name puste                                                          | 400, missing_name                        |
| WR-04 | Klasa niepoprawna   | Zły format emaila               | API      | email "ala@"                                                        | 400, invalid_email                       |
| WR-05 | Klasa niepoprawna   | Pusta wiadomość                 | API      | wiadomość pusta                                                     | 400, missing_message                     |
| WR-06 | Wartość brzegowa    | Wiadomość 1000 znaków           | API      | wiadomość o długości 1000                                           | 200 (dozwolone)                          |
| WR-07 | Wartość brzegowa    | Wiadomość 1001 znaków           | API      | wiadomość o długości 1001                                           | 400, message_too_long                    |
| WR-08 | Klasa niepoprawna   | Nieistniejący pies              | API      | dog_id 4                                                            | 404, invalid_dog                         |
| WR-09 | Klasa niepoprawna   | Pies w szkicu                   | API      | dog_id szkicu                                                       | 404, invalid_dog                         |