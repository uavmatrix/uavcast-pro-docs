# Bezpieczeństwo

> Ustaw, co pojazd ArduPilot lub PX4 robi przy niskiej baterii, utracie radia lub stacji naziemnej, a także wysokość powrotu, prędkość lądowania i geofencing w MavCraft GCS.

Karta **Bezpieczeństwo** na prawej krawędzi określa, co pojazd robi sam, gdy coś pójdzie nie tak. Te ustawienia są parametrami pojazdu, więc działają nadal, gdy MavCraft jest zamknięty.

Wartość jest wysyłana do pojazdu, gdy ją zmienisz. Widzisz tylko sekcje i ustawienia, które ma Twój pojazd. Zdjęcia pokazują kopter ArduPilot. **Pokaż wszystkie parametry** otwiera pełną listę w Parametrach.

> **Sprawdź, zanim zaufasz**
>
> Po zmianie sprawdź to na ziemi, ze zdjętymi śmigłami, albo najpierw poleć w [symulatorze](https://docs.uavmatrix.com/pl/mavcraft/simulator/).

## Bateria

![Sekcja Bateria: niskie napięcie 14 V z akcją RTL, napięcie krytyczne 13,2 V z akcją Ląduj, niska pojemność wyłączona i pojemność 5200 mAh](https://docs.uavmatrix.com/pl/img/mavcraft/settings/safety-battery.webp)

Są dwa poziomy. **Niski** powinien zostawić dość energii, aby wrócić do domu. **Krytyczny** to ostatnia szansa na lądowanie.

- **Niskie napięcie** i **Akcja niska:** zwykle **RTL**.
- **Napięcie krytyczne** i **Akcja krytyczna:** zwykle **Ląduj**.
- **Niska pojemność:** też liczy się jako niski poziom, gdy zostało mniej niż tyle mAh. 0 wyłącza to.
- **Pojemność:** rozmiar baterii w mAh.

Typowy start dla LiPo to 3,5 V na ogniwo dla poziomu niskiego i 3,3 V dla krytycznego. Dla 4 ogniw to 14,0 V i 13,2 V. Sprawdź kartę katalogową swojej baterii.

Na PX4 poziomy są podawane w procentach: **Niski**, **Krytyczny** i **Próg awaryjny**.

## Radio

![Sekcja Radio: Akcja radia RTL i PWM radia 975 µs](https://docs.uavmatrix.com/pl/img/mavcraft/settings/safety-radio.webp)

Co pojazd robi, gdy sygnał nadajnika zostanie utracony.

- **Akcja radia:** zwykle **RTL**.
- **PWM radia:** sygnał uznawany jest za utracony, gdy gaz jest poniżej tej wartości. Ustaw ją co najmniej 10 µs poniżej najniższego gazu i powyżej wartości, którą odbiornik wysyła, gdy utracił nadajnik.

Na PX4 **Limit utraty radia** to czas, przez jaki sygnał musi być nieobecny.

## Łącze GCS

![Sekcja Łącze GCS: Akcja GCS RTL i Limit czasu GCS 5 sekund](https://docs.uavmatrix.com/pl/img/mavcraft/settings/safety-gcs.webp)

Co pojazd robi, gdy przestaje słyszeć MavCraft.

- **Akcja GCS:** co zrobić. Włącz to, gdy latasz bez nadajnika, na przykład przez 4G.
- **Limit czasu GCS:** ile sekund czekać. Sieć komórkowa może mieć krótkie przerwy, więc 5 sekund lub więcej zapobiega fałszywym alarmom.

> **notatka**
>
> Gdy to jest włączone, zamknięcie MavCraft albo jego łącza w locie też uruchamia akcję.

## EKF

![Sekcja EKF: Akcja EKF Ląduj i Próg EKF 0.8](https://docs.uavmatrix.com/pl/img/mavcraft/settings/safety-ekf.webp)

EKF wylicza, gdzie znajduje się pojazd. Gdy nie jest już tego pewny, na przykład przy słabym GPS albo zakłóconym kompasie, ta akcja się uruchamia. Utrzymuj próg na poziomie 0.8, chyba że wiesz, dlaczego go zmieniasz.

## Powrót

![Sekcja Powrót: wysokość powrotu 30 m, prędkość powrotu 0, krążenie nad punktem startu przez 5 sekund i prędkość lądowania 0,5 m/s](https://docs.uavmatrix.com/pl/img/mavcraft/settings/safety-return.webp)

- **Wysokość powrotu:** pojazd wznosi się na tę wysokość, zanim poleci do domu. Ustaw ją wyżej niż każde drzewo, maszt i budynek wokół Ciebie.
- **Prędkość powrotu:** 0 oznacza normalną prędkość pojazdu.
- **Krążenie nad punktem startu:** jak długo czeka nad punktem startu, zanim wyląduje.
- **Prędkość lądowania:** prędkość w ostatniej części lądowania.

## Geofencing

![Sekcja Geofencing: Geofencing włączony, maks. wysokość 100 m, promień 300 m i akcja geofencingu RTL lub Ląduj](https://docs.uavmatrix.com/pl/img/mavcraft/settings/safety-fence.webp)

Granica, przy której pojazd zawraca.

- **Geofencing:** włączone albo wyłączone.
- **Maks. wysokość** i **Promień:** liczone od punktu startu.
- **Akcja geofencingu:** co się dzieje, gdy pojazd tam dotrze.

Aby narysować na mapie obszary dozwolone i zakazane, użyj karty **Geofencing** w [Planie](https://docs.uavmatrix.com/pl/mavcraft/plan/).

## Offboard (PX4)

![Sekcja Offboard na pojeździe PX4: Akcja przy utracie Offboard, tryb Position](https://docs.uavmatrix.com/pl/img/mavcraft/settings/px4-offboard.webp)

Co robi pojazd PX4, gdy komputer pokładowy, który steruje nim w trybie Offboard, przestaje odpowiadać.

## Inne autopiloty

Niektóre kontrolery lotu przedstawiają się jako ArduPilot albo PX4, ale używają własnych nazw parametrów. MavCraft wtedy wyświetla parametry, które wyglądają na związane z bezpieczeństwem. Przed ich zmianą przeczytaj instrukcję kontrolera lotu.

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/safety/
