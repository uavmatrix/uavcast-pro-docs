# Sterowanie lotem

> Używaj gadżetu Sterowanie lotem w widoku Lot MavCraft GCS, aby wstrzymać lub wznowić pojazd, zmienić jego wysokość lub prędkość, przerwać lądowanie i wznowić zatrzymaną misję.

MavCraft GCS jest w wersji alfa. Spodziewaj się błędów i dokładnie testuj polecenia w locie, zanim na nich polegasz.

Gadżet **Sterowanie lotem** to mały rząd przycisków do sterowania w locie w widoku Lot. Działa na pojazdach zaznaczonych w panelu [Flota](https://docs.uavmatrix.com/pl/mavcraft/fleet/) albo na aktywnym pojeździe, gdy nic nie jest zaznaczone.

## Gadżet Sterowanie lotem

![Rząd Sterowanie lotem: pomarańczowy przycisk Wstrzymaj, przycisk wysokości pokazujący 42 m ze strzałką góra-dół oraz przycisk prędkości pokazujący 6,5 m/s z zegarem. Rząd ma ciemne zaokrąglone tło](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Rząd jest gadżetem w widoku Lot. Znajduje się w prawym górnym rogu, tuż na lewo od **+ Gadżet**, a widok Lot zaczyna się od niego raz. Jego przyciski pokazują wartości na żywo: wysokość i prędkość pojazdu, którym sterujesz.

- Usuń go jak każdy gadżet. Aby go przywrócić, wybierz **Gadżet**, a potem **Sterowanie lotem**. W jednym widoku Lot jest jeden rząd.
- Przesuwaj go, stylizuj albo blokuj jak każdy inny gadżet. Szerokość rzędu wynika z jego przycisków i nie można jej zmienić.
- Kliknij prawym przyciskiem rząd i wybierz **Edytuj przyciski lotu**, aby dodać, usunąć lub przeciągnąć przyciski. Możesz też dodać własne przyciski akcji, które są potwierdzane tak samo jak w panelu sterowania.
- Każdy rodzaj pojazdu ma własną listę: wielowirnikowce, samoloty, samoloty VTOL, łaziki i łodzie, łodzie podwodne oraz inne pojazdy. **Przywróć domyślne dla ...** przywraca jedną listę do ustawień domyślnych.

Rząd pokazuje poniższe wbudowane sterowanie. Sterowanie pojawia się tylko wtedy, gdy zaznaczone pojazdy mogą z niego korzystać.

| Sterowanie | Pokazuje się, gdy | Działa, gdy |
| --- | --- | --- |
| Wstrzymaj, potem Kontynuuj | Pojazd ma tryb Hold | Wstrzymaj: jest uzbrojony i nie jest wstrzymany. Kontynuuj: jest wstrzymany |
| Wysokość | Pojazd może zmieniać wysokość | Jest uzbrojony i leci |
| Prędkość | Pojazd może zmieniać prędkość | Jest uzbrojony |
| Promień | Pojazd jest samolotem | Zawsze |
| Przerwij lądowanie | Aktywny pojazd leci lądowanie w misji | Zawsze |

## Wstrzymywanie i kontynuowanie

![Rząd Sterowanie lotem, gdy pojazd jest wstrzymany: przycisk Wstrzymaj zmienił się w pomarańczowy przycisk Kontynuuj z ikoną odtwarzania, a dalej przycisk wysokości pokazujący 42 m i przycisk prędkości pokazujący 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Wstrzymaj** zatrzymuje zaznaczone pojazdy w miejscu, w którym są. W misji **Kontynuuj** wznawia misję. Gdy pojazd jest wstrzymany, jego przycisk Wstrzymaj zmienia się w **Kontynuuj** i pozostaje podświetlony.

Jeśli tryb lotu pojazdu pozwala zatrzymać się w miejscu, Wstrzymaj zachowuje ten tryb. W innych trybach Wstrzymaj przełącza pojazd w jego tryb Hold. Kontynuuj wymaga podglądu i przesunięcia suwaka, tak jak inne polecenia wysyłane do pojazdu.

Wstrzymaj domyślnie wymaga drugiego kliknięcia. Możesz to zmienić w **Edytuj przyciski lotu**.

## Zmiana wysokości

![Panel Zmień wysokość: wskazanie Teraz 42 m, przycisk minus, pole z 42 i jednostką m, przycisk plus, napis Nad startem oraz pomarańczowy przycisk Leć na 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Kliknij przycisk wysokości, aby otworzyć **Zmień wysokość**. Panel pokazuje bieżącą wysokość jako **Teraz** oraz docelową wysokość nad startem w używanej jednostce. Ustaw ją przyciskami **−** i **+** albo wpisz ręcznie, a następnie naciśnij **Leć na** nową wysokość. Gdy cel jest równy bieżącej wysokości, panel to mówi, a przycisk jest wyłączony.

Gdy zaznaczono kilka pojazdów, panel zaczyna od najwyższego z nich. Polecenie przechodzi przez ten sam podgląd co inne polecenia floty, więc możesz sprawdzić każdy pojazd, zanim przesuniesz suwak, aby wysłać.

Wysokość może też zmieniać się o stały krok przy każdym kliknięciu, zamiast otwierać panel. Wybierz dla niej **Kroki** w **Edytuj przyciski lotu**.

## Zmiana prędkości

![Panel Prędkość względem ziemi: wskazanie Teraz 6,5 m/s, przycisk minus, pole z 7 i jednostką m/s, przycisk plus oraz pomarańczowy przycisk Ustaw 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Kliknij przycisk prędkości, aby otworzyć panel prędkości. Ma tytuł **Prędkość względem ziemi** dla większości pojazdów albo **Prędkość powietrzna** dla samolotów i pokazuje bieżącą wartość jako **Teraz**. Ustaw cel przyciskami **−** i **+** albo wpisz go ręcznie, a następnie naciśnij **Ustaw** z nową prędkością.

Zmiana prędkości jest wykonywana tylko w trybach Auto lub Guided. W każdym innym trybie podgląd ostrzega, że *Nie zostanie wykonana w ...*, więc najpierw zmień tryb.

## Promień (samoloty)

Przycisk **Promień** pojawia się tylko dla samolotów. Ustawia promień okręgu, po którym samoloty lecą podczas krążenia: w trybach Krążenie, Guided, Powrót oraz podczas krążenia w misji. Ustaw go także przed startem.

## Krążenie tutaj

**Krążenie tutaj** nie znajduje się w rzędzie. Kliknij prawym przyciskiem punkt na mapie i wybierz **Krążenie tutaj…**. Karta pyta o promień, kierunek, prędkość i wysokość, a okrąg na mapie pokazuje orbitę, którą możesz przeciągnąć, aby zmienić jej rozmiar.

Opcję oferują tylko pojazdy, które potrafią krążyć wokół punktu. W przypadku wielowirnikowca drążek gazu nadal wznosi się i opada w trybie okręgu, więc trzymaj go na środku, gdy pojazd krąży. Podgląd mówi, kiedy pojazd najpierw leci w trybie Guided do środka, a potem na okrąg.

## Przerwanie lądowania

**Przerwij lądowanie** pojawia się tylko wtedy, gdy aktywny pojazd leci część lądowania misji. To odejście na drugi krąg: pojazd wznosi się na wysokość przerwania lądowania i ląduje ponownie. Domyślnie wymaga drugiego kliknięcia.

Przycisk pokazuje się tylko dla pojazdów, które potrafią odejść na drugi krąg, na przykład ArduPlane i QuadPlane.

## Wznów misję

**Wznów misję** to karta w widoku Lot. Pojawia się po zatrzymaniu misji, na przykład po Powrocie, Lądowaniu lub rozbrojeniu, i śledzi, gdzie pojazd się zatrzymał:

- Gdy pojazd jest nadal uzbrojony, karta oferuje **Kontynuuj misję od WP** i numer punktu trasy.
- Gdy pojazd jest rozbrojony, wybierasz **Wznów od** punktu trasy za pomocą licznika. Karta może wtedy **Wyślij misję od WP** i pokazać *Uzbrój pojazd, a następnie uruchom misję*.
- Gdy pojazd wylądował po ostatnim punkcie trasy, karta pokazuje *Wylądowano po ostatnim punkcie trasy* i pyta, czy usunąć misję z pojazdu. **Zachowaj** zostawia ją w pojeździe.

Wznowienie pomija punkty trasy, które zostały już przelecone, i zachowuje ustawienia startu, prędkości oraz kamery z planu.

Source: https://docs.uavmatrix.com/pl/mavcraft/flight-controls/
