# Happy Fafik

Aplikacja ułatwiająca kontakt między osobami szukającymi psa a schroniskami, w których czekają one na nowy dom. Projekt portfolio (koncept demo).

Główny widok, `discover-dogs`, jest wzorowany na aplikacjach randkowych: użytkownik przegląda psy i zapisuje je jako polubione albo odrzucone, czyta opisy i może napisać do schroniska, żeby poznać konkretnego psa. Archiwum pozwala wrócić do psów, które już przejrzał. Dostępne są też podstawowe informacje o schroniskach publikujących psy w aplikacji.

## Demo

<p align="center">
  <img src="screenshots/demo.gif" alt="Demo aplikacji: przeglądanie psów, polubienie i odrzucenie, filtry, strona schroniska" width="300">
</p>

## Zrzuty ekranu

<p>
  <img src="screenshots/Screenshot%202026-11-18%20200800.png" alt="Widok discover-dogs: karta psa z przyciskami odrzucenia i polubienia" width="23%">
  <img src="screenshots/Screenshot%202026-11-18%20200822.png" alt="Lista schronisk współpracujących" width="23%">
  <img src="screenshots/Screenshot%202026-11-18%20200844.png" alt="Strona schroniska z danymi kontaktowymi i mapą" width="23%">
  <img src="screenshots/Screenshot%202026-11-18%20200927.png" alt="Archiwum polubionych psów" width="23%">
</p>

## Funkcje

- przeglądanie dostępnych psów z galerią zdjęć,
- polubienie lub odrzucenie psa oraz archiwum przejrzanych psów,
- filtrowanie psów (rozmiar, płeć, zakres wagi i wieku, odległość od wybranej lokalizacji) oraz wyszukiwanie po imieniu,
- strony schronisk z danymi kontaktowymi i mapą,
- formularz zapytania o spacer z psem, który wysyła wiadomość do schroniska,
- powiadomienia wewnątrz aplikacji,
- podstrona „Jak to działa”,
- konta schronisk tworzone przez administratora: schronisko dodaje swoje psy w panelu WordPressa.

Aplikacja nie ma kont użytkowników. Polubione i odrzucone psy, filtry oraz powiadomienia są zapisywane w `localStorage` przeglądarki.

## Stack

- **Backend:** WordPress. Dane psów i schronisk (własne typy treści, ACF), REST API WordPressa, własny endpoint do formularza i wysyłka wiadomości przez `wp_mail`.
- **Frontend:** JavaScript (vanilla, moduły ES), SCSS podzielony na moduły, budowanie przez webpack (`@wordpress/scripts`).
- **Biblioteki i usługi:** Swiper (galerie zdjęć), Google Maps API (mapa na stronie schroniska), Photon od Komoot (wyszukiwanie lokalizacji w filtrach).

## Testy

W folderze [`qa/`](../qa/README.md) udokumentowano ręczne przypadki testowe (UI i API), wyniki przebiegów oraz zgłoszone błędy z dowodami. Pełny przebieg obejmował 52 przypadki i wykrył 4 błędy: 2 naprawione i zretestowane (BUG-03, BUG-04) oraz 2 otwarte o niskiej ważności (BUG-01, BUG-02). Każdy wynik jest powiązany z wersją kodu (commitem). Szczegółowy opis zawartości folderu: [`qa/README.md`](../qa/README.md).

## Jak uruchomić

Projekt był uruchamiany i testowany wyłącznie lokalnie (Local, WordPress 7.1.2, PHP 8.2).

1. Przygotuj czystą instalację WordPressa (np. w Local) i zainstaluj wtyczki **Advanced Custom Fields** oraz **Members**. Do budowania zasobów potrzebny jest też Node.js.
2. W ustawieniach WordPressa ustaw bezpośrednie odnośniki na **Nazwa wpisu**. Aplikacja korzysta z adresów `/wp-json/...`, `/discover-dogs/` i `/how-it-works/`.
3. Sklonuj repozytorium do `wp-content/themes/` i aktywuj motyw.
4. W panelu przejdź do ACF → Field Groups i zsynchronizuj grupy pól (przycisk **Sync**, definicje są w `acf-json/`).
5. Utwórz dwie strony o adresach (slugach) `discover-dogs` i `how-it-works`. Motyw rozpoznaje je po slugu.
6. W katalogu motywu zainstaluj zależności i zbuduj zasoby: `npm install`, a potem `npm run build`.
7. Klucz Google Maps w `functions.php` jest ograniczony do domeny `happy-fafik.local`. Przy innej domenie podstaw własny klucz (włączone API: Maps JavaScript, Geocoding i Places (New)) w dwóch miejscach w `functions.php`.
8. Przypisz uprawnienia typów `dog` i `shelter` rolom (wtyczka Members), bo typy mają własne uprawnienia.
9. Administrator tworzy konto użytkownika dla każdego schroniska, a następnie wpis schroniska z tym użytkownikiem jako autorem. Wpisy psów muszą mieć autora z tego samego konta. Dzięki temu schronisko ma dostęp do własnego profilu i może dodawać psy.

W Local wiadomości z formularza kontaktowego przechwytuje Mailpit.

## Znane problemy i ograniczenia

- [BUG-01](../qa/bugs/BUG-01.md): podgląd szkicu schroniska przekierowuje na nieistniejącą stronę.
- [BUG-02](../qa/bugs/BUG-02.md): nieistniejący adres wyświetla stronę startową zamiast komunikatu 404.
- Wyszukiwanie obejmuje tylko pola pierwszego poziomu odpowiedzi API, więc nie działa np. po opisie psa.
- Gdy użytkownik otworzy w `discover-dogs` psa, który nie jest pierwszy na liście schroniska, psy znajdujące się na liście przed nim nie są pokazywane w tej sesji przeglądania. Po ostatnim psie wyświetla się komunikat o przejrzeniu wszystkich. Ten sam mechanizm działa w archiwum polubionych i odrzuconych.
- Endpoint wysyłki formularza (`walk-request`) nie ma limitu zapytań.
- Klucz Google Maps jest w kodzie (`functions.php`) i ograniczony do domeny deweloperskiej. W projekcie produkcyjnym trafiłby do konfiguracji poza repozytorium.

## Plany

Usunięcie znanych problemów, a następnie przepisanie frontu w Reakcie i przeniesienie backendu na własne API.
