# TODO — Meeting Cost App

Lista zadań do zrealizowania w kolejności implementacji.

---

## 1. Struktura projektu

- [ ] Utwórz `index.html` z podstawowym szkieletem HTML5
- [ ] Utwórz `style.css` (pusty, podlinkowany w `index.html`)
- [ ] Utwórz `app.js` (pusty, podlinkowany w `index.html`)
- [ ] Sprawdź, że `index.html` otwiera się lokalnie w przeglądarce bez błędów w konsoli

---

## 2. Widok główny — konfiguracja ról (View 1)

- [ ] Dodaj sekcję z kafelkami ról (Manager, Senior, Mid, Junior)
- [ ] Każdy kafelek zawiera: nazwę roli, przyciski `-` i `+`, aktualny licznik
- [ ] Zaimplementuj logikę inkrementacji i dekrementacji (min. 0)
- [ ] Wyświetl podgląd łącznego kosztu godzinowego (`totalHourlyRate`) pod kafelkami
- [ ] Dodaj przycisk „Start" przyklejony do dołu ekranu (sticky)
- [ ] Zablokuj przycisk „Start" jeśli łączna liczba uczestników wynosi 0

---

## 3. Model danych i localStorage

- [ ] Zdefiniuj domyślną tablicę `roles` z polami `name`, `rate`, `count`
- [ ] Przy starcie aplikacji wczytaj role z `localStorage` (`meetingCost:roles`) lub użyj domyślnych
- [ ] Zapisuj role do `localStorage` przy każdej zmianie licznika
- [ ] Zdefiniuj domyślne ustawienia (`meetingCost:settings`) z walutą `PLN`
- [ ] Wczytaj ustawienia z `localStorage` przy starcie

---

## 4. Logika timera

- [ ] Zaimplementuj zmienne stanu: `startTime`, `pausedAt`, `totalPausedMs`, `isRunning`
- [ ] Funkcja `startMeeting()` — ustawia `startTime`, ustawia `isRunning = true`
- [ ] Funkcja `pauseMeeting()` — zapisuje `pausedAt`, ustawia `isRunning = false`
- [ ] Funkcja `resumeMeeting()` — dodaje różnicę do `totalPausedMs`, czyści `pausedAt`, ustawia `isRunning = true`
- [ ] Funkcja `resetMeeting()` — zeruje cały stan timera, wraca do View 1
- [ ] Funkcja `getElapsedMs()` — oblicza czas na podstawie `Date.now()` i `totalPausedMs`

---

## 5. Kalkulacja kosztu

- [ ] Funkcja `getTotalHourlyRate()` — `sum(rate × count)` po wszystkich rolach
- [ ] Funkcja `getTotalParticipants()` — `sum(count)` po wszystkich rolach
- [ ] Funkcja `getMeetingCost()` — `totalHourlyRate × elapsedTimeInHours`
- [ ] Upewnij się, że czas nigdy nie jest liczony inkrementalnie — tylko z timestampów

---

## 6. Pętla renderowania

- [ ] Uruchom `setInterval` co 250–500 ms po starcie spotkania
- [ ] Każdy tick: przelicz koszt, zaktualizuj DOM
- [ ] Zatrzymaj interval po pauzie i resecie
- [ ] Upewnij się, że nie powstają zduplikowane intervale

---

## 7. Widok aktywnego spotkania (View 2)

- [ ] Ukryj View 1, pokaż View 2 po kliknięciu „Start"
- [ ] Wyświetl duży, żywy koszt spotkania (główny element)
- [ ] Wyświetl czas trwania w formacie `HH:MM:SS`
- [ ] Wyświetl łączną liczbę uczestników i stawkę godzinową
- [ ] Dodaj przycisk „Pauza" / „Wznów" (przełączający się)
- [ ] Dodaj przycisk „Reset"

---

## 8. Formatowanie walutowe

- [ ] Zaimplementuj funkcję formatującą przez `Intl.NumberFormat`
- [ ] Domyślna waluta: `PLN`
- [ ] Obsłuż `PLN`, `EUR`, `USD`
- [ ] Stosuj formatowanie wszędzie tam, gdzie wyświetlany jest koszt

---

## 9. Widok ustawień (View 3)

- [ ] Dodaj przycisk/link prowadzący do ustawień z View 1
- [ ] Formularz edycji nazw i stawek dla każdej roli
- [ ] Wybór waluty (PLN / EUR / USD)
- [ ] Przycisk „Zapisz" — zapisuje do `localStorage`, wraca do View 1
- [ ] Przycisk „Anuluj" — wraca do View 1 bez zapisu

---

## 10. Stylowanie mobilne (CSS)

- [ ] Reset / normalize CSS
- [ ] Jednocolumnowy layout, max-width ok. 480 px, wycentrowany na desktopie
- [ ] Minimum `font-size: 16px` wszędzie (zapobiega zoomowi iOS)
- [ ] Przyciski `+` / `-`: min. 44×44 px
- [ ] Sticky „Start" przy dole ekranu (`position: sticky; bottom: 0`)
- [ ] Wysoki kontrast tekstu
- [ ] Brak efektów `hover` jako jedynego sposobu interakcji
- [ ] Sprawdź layout na szerokości 375 px (iPhone SE)

---

## 11. Testowanie manualne

- [ ] Golden path: konfiguruj role → Start → obserwuj koszt → Pauza → Wznów → Reset
- [ ] Sprawdź, że po przeładowaniu strony role i ustawienia są przywrócone z localStorage
- [ ] Sprawdź, że koszt nie rośnie podczas pauzy
- [ ] Sprawdź, że timer bazuje na rzeczywistych timestampach (odporny na uśpienie zakładki)
- [ ] Sprawdź na Safari / iPhone (emulator lub urządzenie fizyczne)
- [ ] Sprawdź na desktopowym Chrome / Firefox
- [ ] Sprawdź przy 0 uczestnikach — „Start" powinien być nieaktywny

---

## 12. Publikacja na GitHub Pages

- [ ] Upewnij się, że wszystkie pliki są w głównym katalogu repozytorium (lub `/docs`)
- [ ] Włącz GitHub Pages w ustawieniach repozytorium
- [ ] Sprawdź, że aplikacja działa pod adresem `https://<user>.github.io/<repo>/`
- [ ] Sprawdź brak błędów w konsoli na produkcji
