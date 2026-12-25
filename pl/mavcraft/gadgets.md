# Gadżety

> Dodawaj gadżety do widoku Lot w MavCraft GCS, używaj Szybkich wartości, zmieniaj wygląd gadżetu i twórz panel sterowania z własnymi przyciskami akcji.

Gadżety to przyrządy, które umieszczasz w widoku Lot: zegar, liczba, pasek, wykres, zestaw Szybkich wartości albo panel sterowania z własnymi przyciskami. Możesz przesuwać, zmieniać rozmiar, blokować i otwierać w osobnym oknie dowolny gadżet.

## Dodawanie gadżetu

![Menu Gadżet: gotowe panele, takie jak Panel sterowania i Bateria, Zapisane panele i Kokpity, lista Sugerowane wartości z ich rodzajami oraz formularz Własny z rodzajami Zegar, Liczba, Pasek i Wykres](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Kliknij **Gadżet** w prawym górnym rogu widoku Lot.

2. Wybierz z menu:

   - **Panel sterowania**, **Sterowanie lotem**, **Sterowanie ładunkiem**, **Bliskość** i **Bateria** to gotowe panele.
   - **Zapisane panele** i **Kokpity** zawierają panele i układy, które zapisałeś wcześniej.
   - **Sugerowane** wyświetla listę częstych wartości, takich jak Prędkość powietrzna, Prędkość względem ziemi, Wysokość, Prędkość wznoszenia i Napięcie baterii. Wybierz jedną, aby ją dodać.
   - **Własny** dodaje dowolną wartość. Wyszukaj ją, na przykład `servo3` albo `ekf vel`, a następnie wybierz rodzaj: **Zegar**, **Liczba**, **Pasek** lub **Wykres**, i wybierz **Dodaj gadżet**.

Kliknij prawym przyciskiem gadżet, aby otworzyć jego menu:

- **Edytuj…** zmienia, co pokazuje, jego zakres i poziomy ostrzeżeń.
- **Styl** i **Wygląd…** zmieniają jego wygląd (patrz poniżej).
- **Duplikuj**, **Zablokuj położenie**, **Otwórz w osobnym oknie** i **Usuń**.

Przeciągnij gadżet, aby go przesunąć. Zablokowanego gadżetu nie można przesunąć, dopóki go nie odblokujesz.

## Szybkie wartości

**Szybkie wartości** to mała lista wartości, po jednej w wierszu, które wybierasz sam. Użyj jej, aby obserwować kilka liczb, na których najbardziej ci zależy.

- Dodaj wartość przyciskiem **Dodaj wartość…** albo oznacz gwiazdką jedną w panelu **Status**. Wartość oznaczona gwiazdką w Status pojawi się tutaj.
- Usuń wartość przyciskiem **Usuń wartość**, a cały gadżet przyciskiem **Usuń gadżet**.
- Pusty gadżet pokazuje *Dodaj wartość albo oznacz jedną gwiazdką w panelu Status*.

## Wygląd

Kliknij prawym przyciskiem gadżet i wybierz **Wygląd…**, aby zmienić jego wygląd. Panel ma następujące ustawienia:

![Panel Wygląd dla gadżetu zegara, z ustawieniami Tło, Tekst, Kolor i Skala oraz przyciskami Resetuj i Zastosuj do wszystkich gadżetów na dole](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Tło:** krycie, rozmycie, ramka i cień.
- **Tekst:** pokaż nazwę, obrys tekstu, jasność nazwy, jasność wartości i rozmiar wartości.
- **Kolor:** kolor akcentu, z dziesięciu kolorów na panelu (pomarańczowy to kolor motywu).
- **Skala:** liczby skali, jasność i rozmiar tekstu osi oraz tor.

Kliknij **Resetuj**, aby wrócić do standardowego wyglądu. Kliknij **Zastosuj do wszystkich gadżetów**, aby nadać ten wygląd każdemu gadżetowi, także nowym.

## Panel sterowania

![Gadżet panelu sterowania z domyślnymi przyciskami: Powrót, Ląduj, Utrzymaj, Uruchom misję, Uzbrój i Rozbrój](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Panel sterowania to grupa przycisków, które wysyłają polecenia do pojazdu. Używaj go do czynności, które powtarzasz: powrót, lądowanie, utrzymanie, uruchomienie misji, uzbrojenie, zmiana trybu lub ustawienie wyjścia.

### Dodawanie i edycja przycisków

Kliknij prawym przyciskiem panel i wybierz **Dodaj przycisk**. Kliknij prawym przyciskiem przycisk, aby go edytować, zduplikować, przenieść lub usunąć. Każdy przycisk ma:

- **Akcja:** powrót, lądowanie, utrzymanie, uruchomienie misji, start, uzbrojenie, rozbrojenie, tryb lotu, ustawienie serwa, przekaźnik, funkcja AUX, zrobienie zdjęcia albo zmiana prędkości.
- **Etykieta, ikona i kolor** oraz tytuł panelu.
- **Potwierdzenie:** sposób, w jaki przycisk pyta przed wysłaniem. Wybierz **Natychmiast**, **Kliknij dwa razy** (kliknij, a potem kliknij ponownie w ciągu 3 sekund), **Przytrzymaj** (przytrzymaj, aż przycisk się wypełni) albo **Przesuń** (przesuń, aby wysłać).

Niektóre działania zawsze wymagają potwierdzenia. Gdy pojazd jest uzbrojony, przycisk może zapytać o więcej.

Każdy przycisk pokazuje, dlaczego jest wyłączony, gdy nie można go użyć, na przykład *Brak połączonego pojazdu*, *Pojazd nie jest uzbrojony* albo *Ten pojazd nie ma takiego polecenia*.

### Przyciski a zmiany pojazdu

Przycisk jest skonfigurowany dla pojazdu, dla którego powstał. Jeśli wybierzesz inny typ pojazdu, przycisk pokaże **Skonfiguruj dla ..., nie dla tego ...** i będzie czekać. Kliknij go, aby przypisać go ponownie, sprawdź ustawienia, a następnie naciśnij **Gotowe**, aby używać go na tym pojeździe.

Panele, które tworzysz, są zachowywane w **Zapisanych panelach**, więc możesz dodać je ponownie po ich zamknięciu.

## Sterowanie lotem

**Sterowanie lotem** to gotowy panel z typowymi przyciskami do lotu: Wstrzymaj, Wysokość, Prędkość oraz własne przyciski. To dobre miejsce na start, zanim zbudujesz własny panel sterowania.

Source: https://docs.uavmatrix.com/pl/mavcraft/gadgets/
