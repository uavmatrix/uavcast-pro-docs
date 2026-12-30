# Alarmy

> Wybierz, które komunikaty wyskakują w MavCraft GCS, jak długo są widoczne i co jest ogłaszane głosem. Ustaw poziomy ostrzeżeń baterii i łącza oraz twórz własne reguły ostrzeżeń.

Karta **Alarmy** na prawej krawędzi określa, jak dowiadujesz się o problemach. Te ustawienia dotyczą tego komputera. Nie zmieniają tego, co robi pojazd. Aby to zmienić, zobacz [Bezpieczeństwo](https://docs.uavmatrix.com/pl/mavcraft/settings/safety/).

## Wyskakujące wiadomości

![Sekcja Wyskakujące wiadomości: wybór pozycji, rozmiar tekstu, najniższy poziom wyskakujących wiadomości aplikacji i tekstów autopilota, czas wyświetlania każdego poziomu oraz przycisk Pokaż wiadomość testową](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-popups.webp)

- **Pozycja** i **Rozmiar tekstu:** gdzie pojawiają się wyskakujące okna i jak są duże.
- **Wiadomości aplikacji wyskakują od:** najniższy poziom, od którego wyskakują wiadomości samego MavCraft.
- **Teksty autopilota wyskakują od:** to samo dla tekstów wysyłanych przez pojazd.
- **Czas wyświetlania:** jak długo każdy poziom zostaje na ekranie. **Do zamknięcia** zostawia go na stałe.
- **Pokaż wiadomość testową** pokazuje wynik.

Wszystko jest zawsze wymienione w panelu wiadomości, nawet gdy nic nie wyskakuje. Alarmy bezpieczeństwa z uzbrojonego pojazdu zawsze wyskakują.

## Panel wiadomości

![Sekcja Panel wiadomości: Grupuj powtórzenia włączone, Dołącz powtórzenie, które pojawi się w ciągu 2 minut, oraz kolumna Aktywne teraz włączona](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-panel.webp)

- **Grupuj powtórzenia:** ten sam tekst ponownie dodaje się do licznika zamiast tworzyć nowy wiersz.
- **Dołącz powtórzenie, które pojawi się w ciągu:** jak długo czekać, zanim powtórzenie dostanie nowy wiersz.
- **Kolumna Aktywne teraz:** pokazuje ostrzeżenia i błędy, które wciąż trwają.

## Wyciszone na razie

![Sekcja Wyciszone na razie z jedną wiadomością, GPS 1: wykryto zakłócenia, pozostało 15 minut, i przyciskiem Cofnij wyciszenie](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-silenced.webp)

Kliknij prawym przyciskiem myszy wyskakujące okno albo wiersz w panelu wiadomości, aby wyciszyć je na od 1 minuty do 1 godziny albo na **ten lot**. Nadal jest wymienione w panelu wiadomości, ale nie wyskakuje i nie jest ogłaszane głosem. Wyciszone wiadomości są wymienione tutaj, z przyciskiem, który je przywraca.

Gdy pojazd jest uzbrojony, alarm bezpieczeństwa można wyciszyć maksymalnie na 5 minut.

## Wyciszone teksty

![Sekcja Wyciszone teksty z jednym tekstem, EKF3 IMU0 korzysta z GPS, przyciskiem Wyłącz wyciszenie i Resetuj ustawienia wiadomości](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-muted.webp)

Wyciszony tekst pozostaje cichy, dopóki go nie odciszysz. Wycisz tekst z jego wiersza w panelu wiadomości. **Resetuj ustawienia wiadomości** przywraca wartości domyślne.

## Głos

![Sekcja Głos: Ogłaszaj alarmy głosowo włączone, głos Ava English, głośność, tempo mowy, sygnały ostrzegawcze i przycisk Testuj](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-voice.webp)

- **Ogłaszaj alarmy głosowo:** włącza lub wyłącza głos.
- **Głos:** **Ava** to nagrany angielski głos. Jest dostępny jako darmowa wtyczka. **Domyślny systemowy** używa głosu Twojego komputera.
- **Nagrywaj nowe nazwy i teksty:** gdy Ava po raz pierwszy potrzebuje nowej nazwy albo tekstu, te słowa są raz wysyłane do UAVmatrix, aby je nagrać, a nagranie zostaje na tym komputerze. Sam tekst nie jest zapisywany. Wyłącz to, aby nic nie wysyłać.
- **Sygnały ostrzegawcze:** jeden sygnał dla ostrzeżenia, dwa dla krytycznego.
- **Testuj** odtwarza przykład.

## Ogłaszanie

![Sekcja Ogłaszanie: przełączniki dla zmian trybu, uzbrajania, punktów trasy, baterii, łącza, GPS, komunikatów autopilota i ruchu oraz komunikatów o wysokości](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-announce.webp)

Wybierz, co jest ogłaszane.

- **Ogłaszaj komunikaty od:** jak poważny musi być komunikat autopilota, aby został odczytany na głos.
- **Komunikaty o wysokości:** ogłasza wysokość co tyle metrów. 0 wyłącza to.
- **Odczyt stanu:** ogłasza wysokość, prędkość i baterię co tyle sekund. 0 wyłącza to.

Krytyczny poziom baterii jest zawsze ogłaszany.

## Progi ostrzeżeń

![Sekcja Progi ostrzeżeń: bateria niska 30 %, bateria krytyczna 15 %, napięcia, rozrzut ogniw, sygnał radia, utrata pakietów, wysokość i odległość od startu](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-thresholds.webp)

Poziomy, przy których MavCraft ostrzega Cię na HUD, na górnym pasku i głosem. 0 wyłącza sprawdzenie.

- Użyj dwóch poziomów **napięcia**, gdy procent baterii nie jest skalibrowany. Dotyczą całego pakietu.
- **Ostrzeżenie o rozrzucie ogniw** wymaga baterii, która raportuje każde ogniwo.
- **Wysokość nad startem** i **Odległość od startu** tylko ostrzegają. Nie zatrzymują pojazdu. Do tego użyj [geofencingu](https://docs.uavmatrix.com/pl/mavcraft/settings/safety/#geofence).

## Reguły ostrzeżeń

Twórz własne ostrzeżenia dla dowolnej wartości wysyłanej przez pojazd.

![Otwarta reguła ostrzeżenia: wartość Prąd, gdy powyżej 45 A, przez co najmniej 3 s, powiedz Wysoki prąd, ważność Ostrzeżenie, potem mów, dźwięk i wiadomość, dla aktywnego pojazdu, powtarzaj co 30 s](https://docs.uavmatrix.com/pl/img/mavcraft/settings/alerts-rule-open.webp)

1. Kliknij **Dodaj regułę**.
2. Wybierz **Wartość**, na przykład **Prąd**.
3. W polu **Kiedy** wybierz powyżej lub poniżej i wpisz limit. **Teraz** pokazuje wartość w tej chwili.
4. **Przez co najmniej** to, jak długo musi trwać. Kilka sekund zapobiega fałszywym alarmom.
5. W polu **Powiedz** wpisz, co chcesz słyszeć i widzieć.
6. Wybierz **Ważność** i to, co ma się stać: **Mów**, **Dźwięk** lub **Wiadomość**.
7. Kliknij **Testuj**, aby to sprawdzić.

Kilka przydatnych reguł:

| Reguła | Wartość | Kiedy | Przez co najmniej |
| --- | --- | --- | --- |
| Wysoki prąd | Prąd | powyżej 45 A | 3 s |
| Blisko limitu wysokości | Wysokość | powyżej 110 m | 1 s |
| Mało satelitów | Satelity | poniżej 8 | 5 s |

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/messages-and-alerts/
