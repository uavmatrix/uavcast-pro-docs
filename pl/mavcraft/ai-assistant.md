# Asystent AI

> Jak działa opcjonalny Asystent AI MavCraft GCS: odpowiedzi z linkami do właściwej strony, diagnoza problemów z uzbrajaniem i upadkami na podstawie logów lotów, parametrów, trybów lotu i szkiców misji, własny klucz API oraz dlaczego nigdy niczego nie wysyła do kontrolera lotu.

Asystent AI odpowiada prostym językiem na pytania o MavCraft GCS i o twój pojazd. Zapytaj: „Jak zrobić, żeby przycisk na joysticku zmieniał tryb lotu?”, „ustaw baud serial0 na 57600”, „dlaczego nie chce się uzbroić?”, „dlaczego ostatni lot skończył się upadkiem?” albo „zaplanuj przelot mapujący nad polem na mapie na wysokości 60 m”. Asystent wyszuka odpowiedź, odczyta stan pojazdu i logi lotów, wskaże właściwą stronę przyciskiem, zaproponuje zmianę albo przygotuje szkic misji.

Asystent jest **domyślnie wyłączony**. Włączasz go, wybierasz dostawcę AI i wpisujesz własny klucz API. Dopóki jest wyłączony, żadne dane nie są wysyłane do dostawcy.

> **Nigdy nie wysyła poleceń do kontrolera lotu**
>
> Asystent może tylko czytać i proponować. Sugerowana zmiana parametru trafia na stronę Parametry jako niezapisana edycja i dociera do pojazdu dopiero wtedy, gdy **ty** naciśniesz tam **Zapisz**, tak samo jak zmiana wpisana ręcznie. Szkic misji trafia do widoku Plan jako niezapisane zmiany i dociera do pojazdu dopiero wtedy, gdy **ty** naciśniesz tam **Zapisz**. Asystent nie może uzbroić drona, zmienić trybu, zapisać parametrów, wgrać misji ani wysłać żadnego innego polecenia.

![Panel Asystenta sugerujący nową wartość SERIAL0_BAUD na widoku Lot](https://docs.uavmatrix.com/pl/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Włącz asystenta

1. Otwórz panel **Asystent**: zakładkę z iskrą przy dolnej części prawej krawędzi widoku Lot. Dopóki nie zapiszesz klucza, panel otwiera się na karcie **Ustawienia**. (**Aplikacja** › **Asystent AI** ma przycisk, który też tam prowadzi.)

2. Wybierz **Dostawca**:

   - **Anthropic** dla modeli Claude. Klucz utworzysz na stronie [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** dla modeli GPT. Klucz utworzysz na stronie [platform.openai.com](https://platform.openai.com/api-keys).
   - **Własny serwer** dla dowolnego serwera zgodnego z OpenAI, na przykład Ollama, LM Studio lub vLLM, działającego na twoim komputerze albo w sieci.

3. Sprawdź **Model**. MavCraft wpisuje domyślny model dla każdego dostawcy. **Sprawdź połączenie** wczytuje modele, z których może korzystać twój klucz, więc możesz wybrać inny z listy.

4. Wklej **Klucz API** i naciśnij **Zapisz klucz**. Zapisanie klucza włącza **Asystenta**. Lokalny serwer często nie potrzebuje klucza: ustaw **Asystent** na **Wł.** samodzielnie.

5. Przy **Własny serwer** wpisz **Adres serwera**, na przykład `http://localhost:11434/v1` dla Ollamy.

6. Naciśnij **Sprawdź połączenie**, aby sprawdzić, czy klucz i adres działają.

Gdy klucz jest zapisany, panel przełącza się na kartę **Czat** i możesz zadawać pytania. Przełączać między **Czat** a **Ustawienia** możesz w każdej chwili, u góry panelu. Naciśnij **Ctrl+K** (**Cmd+K** na macOS) i wpisz „asystent” albo „klucz api”, aby otworzyć go z dowolnego miejsca.

![Karta Ustawienia panelu Asystenta, z uwagą o bezpieczeństwie na górze](https://docs.uavmatrix.com/pl/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Twój klucz API

Klucz jest twój, a dostawca rozlicza cię za zadane pytania. MavCraft przechowuje klucz w pęku kluczy systemu: Windows Credential Manager, macOS Keychain lub Linux Secret Service. Jeśli pęk kluczy nie jest dostępny, klucz jest przechowywany tylko do zamknięcia MavCraft, a ustawienia to mówią. Naciśnij **Usuń klucz** (przycisk **×** obok niego), aby go usunąć.

Klucz jest wysyłany tylko do wybranego dostawcy i tylko wtedy, gdy zadajesz pytanie.

## Zadaj pytanie

Pisz w polu na dole panelu i naciśnij **Enter**. **Shift+Enter** dodaje nową linię. Przykłady pod pustą rozmową to dobry punkt startu.

Podczas pracy asystent sprawdza elementy MavCraft: każdą stronę, panel, gadżet i narzędzie Planu oraz to, jak każde z nich się używa, tryby lotu twojego pojazdu, nazwy parametrów i ich dokumentację, porty szeregowe, ostatnie komunikaty pojazdu i to, gdzie znajduje się każde ustawienie. Pod każdą odpowiedzią lista **Sprawdzono** pokazuje, co zostało sprawdzone. Naciśnij **Zatrzymaj**, aby anulować, a **Nowa rozmowa**, aby zacząć od nowa.

Asystent odpowiada w języku, w którym piszesz. Zna nazwy parametrów ArduPilot i PX4, w tym te, których ArduPilot 4.7 zmienił nazwy, oraz parametry, które MavCraft zna na kontrolerach lotu ACFLY.

### Jak zrobić...?

Zapytaj, gdzie coś jest albo jak to zrobić, a odpowiedź poda ścieżkę i kroki, na przykład **Konfiguracja › Radio › Joystick** oraz to, jak nadać przyciskowi akcję **Tryb**. Przycisk pod odpowiedzią, na przykład **Otwórz Konfiguracja › Radio › Joystick**, przenosi cię tam.

### Tryby lotu

Tryby różnią się między autopilotami: ArduPilot ma tryb **Krążenie** i, w samolotach, **Przelot**, a PX4 i ACFLY mają tryb **Pozycja**. Asystent czyta listę trybów twojego pojazdu. Jeśli zapytasz o tryb, którego pojazd nie ma, na przykład o Przelot na multikopterze, powie o tym i poda najbliższy ze swoich trybów.

## Sugerowane zmiany

Gdy odpowiedź jest zmianą, asystent pokazuje ją jako kartę oznaczoną **Sugerowana zmiana · nie wysłano**:

- parametr, jego obecną wartość i sugerowaną, wraz z opisem, co znaczy każda wartość
- jednostkę oraz **Wymagany restart**, gdy pojazd używa nowej wartości dopiero po restarcie
- powód, dla którego zmiana jest sugerowana
- ostrzeżenia, gdy mają znaczenie: pojazd jest uzbrojony, wartość jest wynikiem kalibracji, port to port USB albo zmiana wyłączyłaby MAVLink na porcie, którym jesteś połączony

MavCraft sprawdza każdą sugestię, zanim pokaże kartę. Parametr musi istnieć w twoim pojeździe, nie może być tylko do odczytu, a wartość musi mieścić się w zakresie i być jedną z dozwolonych opcji. Na przykład ArduPilot nie ma prędkości 57000 baud, więc asystent sugeruje 57600 (zapisane jako `57`) i mówi, dlaczego.

### Sprawdź i zapisz

Naciśnij na karcie **Sprawdź w Parametrach**. MavCraft otworzy stronę Parametry przefiltrowaną do tego parametru, z sugerowaną wartością jako niezapisaną edycją oznaczoną **od asystenta**.

![Strona Parametry z sugerowaną wartością jako niezapisaną edycją, oznaczoną „od asystenta”, oraz przyciskiem Zapisz](https://docs.uavmatrix.com/pl/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Sprawdź wartość, a następnie naciśnij **Zapisz**, aby wysłać ją do pojazdu. Aby ją odrzucić, naciśnij **×** przy wartości. Nic nie jest zapisywane, dopóki nie naciśniesz **Zapisz**. **Odrzuć** na karcie ignoruje sugestię.

### Ustawienia MavCraft

Niektóre prośby dotyczą samego MavCraft, a nie pojazdu: „przenieś alarmy na górę okna”, „pokaż wysokość w stopach”, „mapa satelitarna”, „powiększ tekst”. Asystent zna ustawienia MavCraft, ich bieżące wartości i każdy wybór pod nazwą, jaką pokazuje aplikacja, i zmienia je za ciebie na tym komputerze:

- Zwykłe ustawienia (położenie i rozmiar tekstu wyskakujących komunikatów, jednostki, motyw, język, rozmiar interfejsu, mapa, wideo, domyślne ustawienia planowania i tak dalej) zmieniają się od razu. Karta pokazuje **Zmieniono**, z **Cofnij**, aby przywrócić poprzednią wartość, i **Pokaż**, aby otworzyć panel przy tym ustawieniu.
- Ustawienia, które decydują, czy zobaczysz lub usłyszysz ostrzeżenie (alarmy głosowe, sygnały ostrzegawcze, to, które wyskakujące komunikaty się pojawiają, poziomy ostrzeżeń o baterii i łączu), czekają na ciebie: karta pokazuje **Zastosuj** i nic się nie zmienia, dopóki go nie naciśniesz. **Cofnij** działa także tutaj.

Ustawienia, których asystent nie może zmienić, na przykład klucze map albo adresy połączeń, dostają przycisk, który otwiera panel z tym ustawieniem i wskazuje je. Żadne z tych ustawień nie trafia do pojazdu.

## Diagnozuj problemy

Zapytaj asystenta, co poszło nie tak, na przykład:

- „Dlaczego nie chce się uzbroić?”
- „Dlaczego rozbił się podczas ostatniego lotu?”
- „Dlaczego przeszedł w RTL?”
- „Czy wibracje podczas mojego ostatniego lotu były za duże?”
- „W trybie Krążenie dron kręci się po spirali, co mam sprawdzić?”

Asystent odpowiada na podstawie dowodów, a nie domysłów. Podaje czasy, wartości i komunikaty, które znalazł, wyjaśnia, co znaczą, i proponuje kolejny krok z przyciskiem do właściwej strony. Gdy dowodów jest za mało, mówi o tym i wskazuje, co sprawdzić.

### Czego szuka

- **Stan pojazdu:** te same kontrole uzbrajania i czujników, co lista Przed lotem i górny pasek, plus najnowsze komunikaty PreArm, dla każdego podłączonego pojazdu.
- **Logi lotów:** pliki `.bin` i `.ulg` na stronie **Logi** oraz log otwarty w **Analiza logów**. Najpierw czyta podsumowanie lotu (tryby, błędy, failsafe, zdarzenia, wibracje, bateria, GPS, EKF, wyjścia silników, sposób zakończenia lotu), a potem przygląda się dokładniej momentowi, który ma znaczenie, na przykład ostatnim sekundom przed upadkiem. Log telemetrii `.tlog` zawiera tylko to, co zostało wysłane przez łącze, więc może powiedzieć mniej.
- **Dziennik aplikacji:** ostatni dziennik MavCraft, przydatny przy problemach z łączem, wideo i połączeniem.
- **Zmienione parametry:** parametry różniące się od wartości domyślnych, a wartości kalibracji są trzymane osobno.
- **Przewodnik rozwiązywania problemów** dla częstych problemów (uzbrajanie, kompas, GPS, EKF, wibracje, upadki, failsafe, bateria, zasilanie, silniki, strojenie, radio, łącze, wideo, misje), z parametrami i stronami, które je naprawiają.

Aby pozwolić mu czytać log lotu, który nadal jest na pojeździe, najpierw go pobierz: otwórz **Logi**, następnie **W pojeździe** i pobierz lot. Asystent czyta logi tylko na tym komputerze.

Położenia z logów (szerokość i długość geograficzna) nigdy nie są wysyłane do dostawcy. Dostaje on zdarzenia, błędy i odczyty, takie jak wysokość, prędkość, orientacja, wibracje i bateria.

## Przygotuj szkic misji

Poproś o punkty trasy albo przelot mapujący, na przykład:

- „Zaplanuj przelot mapujący pola na mapie na wysokości 60 m”
- „Dodaj 6 punktów trasy w okręgu o promieniu 40 m wokół startu”
- „Poprowadź korytarz wzdłuż tej drogi, o szerokości 50 m”

Asystent nie widzi mapy. Umieszcza misję tam, gdzie wyśrodkowana jest mapa Planu (albo wokół startu, albo w podanych przez ciebie współrzędnych), a przeloty mapujące buduje tym samym narzędziem co widok Plan. Karta oznaczona **Szkic misji · nie wysłano** pokazuje liczbę wierszy, dystans, czas lotu, wysokość i liczbę zdjęć oraz ostrzega o przestrzeni powietrznej, przez którą przebiega trasa, i o pobliskich lotniskach. Ostrzeżenia pochodzą z tej samej kontroli, co pasek narzędzi Planu.

Naciśnij **Wstaw do Planu**. Wiersze pojawiają się w widoku Plan jako niezapisane zmiany. Przelot mapujący pozostaje edytowalny: przeciągnij jego narożniki na prawdziwe pole i naciśnij **Aktualizuj** w panelu przelotu. Sprawdź misję, a następnie naciśnij **Zapisz**, aby wysłać ją do pojazdu.

## Co może czytać

W obszarze **Co może czytać** na karcie **Ustawienia** asystenta wybierasz, co MavCraft może udostępnić dostawcy:

| Element | Domyślnie | Co jest udostępniane |
| --- | --- | --- |
| Typ pojazdu, firmware i parametry | Wł. | Nazwy parametrów, ich wartości i dokumentacja, porty szeregowe |
| Ustawienia MavCraft GCS | Wł. | Mapa, wideo, jednostki, wyskakujące komunikaty, alarmy i inne ustawienia aplikacji z bieżącymi wartościami oraz panel, w którym każde z nich się znajduje. Wył. oznacza też, że asystent ich nie zmienia |
| Komunikaty pojazdu, powody PreArm i stan | Wł. | Ostatnie komunikaty statusu oraz kontrole uzbrajania i czujników, dzięki czemu może wyjaśnić błąd PreArm |
| Logi lotów i dziennik aplikacji | Wł. | Zdarzenia, błędy i odczyty z logów lotów na tym komputerze (nigdy położenia) oraz ostatni dziennik MavCraft |
| Edytowana misja i obszar mapy | Wł. | Punkty trasy, start i środek mapy, dzięki czemu może przygotować szkice misji |
| Telemetria na żywo i położenie | Wył. | Tryb, orientacja, prędkości, wysokość, położenie, GPS, bateria i jakość łącza |

Asystent widzi tylko to, co zaznaczysz. Dostaje kopię wartości, gdy o nią poprosisz, a nie stałe połączenie z pojazdem. Twoje pytania i udostępnione wartości trafiają do wybranego dostawcy, zgodnie z jego zasadami prywatności. Przy **Własny serwer** nic nie opuszcza twojej sieci.

## Jak MavCraft nie pozwala mu sterować dronem

Zasada, że asystent nigdy nie wysyła niczego do kontrolera lotu, jest wbudowana w MavCraft, a nie pozostawiona modelowi AI:

- Asystent ma dwa rodzaje narzędzi: narzędzia, które **czytają** kopię stanu MavCraft, i narzędzia, które **proponują** zmianę w formie karty. Jedyne, co sam może zmienić, to ustawienia samego MavCraft na tym komputerze, wymienione jedno po drugim, każde z przyciskiem **Cofnij**. Nie ma narzędzia, które zapisuje parametr, wgrywa misję lub wysyła polecenie.
- Część MavCraft, która łączy się z dostawcą AI, nie ma dostępu do łącza z pojazdem.
- Sugerowany parametr staje się niezapisaną edycją na stronie Parametry dopiero po naciśnięciu **Sprawdź w Parametrach**. Jego zapisanie nadal wymaga naciśnięcia **Zapisz**, z tymi samymi sprawdzeniami co przy każdej innej zmianie parametru. Szkic misji działa tak samo w widoku Plan.
- Automatyczne testy przy każdym wydaniu sprawdzają, że żaden kod asystenta nie może dotrzeć do tych części MavCraft, które wysyłają dane do pojazdu.

Mimo to odpowiedzi AI mogą być błędne. Przeczytaj każdą sugestię, zanim ją zapiszesz, szczególnie dotyczącą failsafe, portów szeregowych i wartości kalibracji, a zmiany testuj na ziemi.

## Rozwiązywanie problemów

- **Brak zapisanego klucza:** wklej klucz na karcie **Ustawienia** asystenta i naciśnij **Zapisz klucz**.
- **Klucz został odrzucony:** sprawdź, czy skopiowałeś cały klucz i czy należy do wybranego dostawcy.
- **Nie znaleziono modelu:** naciśnij **Sprawdź połączenie** i wybierz model z listy.
- **Przekroczony limit zapytań albo wyczerpane środki:** poczekaj chwilę albo sprawdź stronę rozliczeń u swojego dostawcy.
- **Asystent nie może znaleźć mojego logu:** pobierz lot z pojazdu w **Logi** › **W pojeździe** albo otwórz go w **Analiza logów**, a potem zapytaj ponownie.
- **Własny serwer nie odpowiada:** sprawdź **Adres serwera**, łącznie z `/v1` na końcu, oraz czy serwer działa i jest dostępny z tego komputera.

Source: https://docs.uavmatrix.com/pl/mavcraft/ai-assistant/
