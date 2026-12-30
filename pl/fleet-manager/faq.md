# FAQ Fleet Manager

> Odpowiedzi na częste pytania o Fleet Manager: limity dronów, licencje, VPN, stacje naziemne, ArduPilot i PX4, przechowywanie danych oraz przenoszenie dronów.

### Czego potrzebuję, aby korzystać z Fleet Manager?

Konta UAVmatrix oraz dronów z UAVcast-Pro i aktywowaną licencją. Licencja każdego drona musi należeć do członka twojej organizacji. Zobacz [Licencje i miejsca](https://docs.uavmatrix.com/pl/fleet-manager/licenses/).

### Czy Fleet Manager kosztuje dodatkowo?

Nie. Fleet Manager jest wliczony w twoją licencję UAVcast-Pro. Nie ma osobnej subskrypcji, a członkowie zespołu są bezpłatni.

### Ilu dronów mogę zarządzać?

Sam Fleet Manager nie ustala limitu. Każdy dron potrzebuje własnej aktywacji licencji UAVcast-Pro, więc liczba dronów zależy od licencji i miejsc na urządzenia, które posiadasz.

### Czy członkowie zespołu potrzebują licencji?

Nie. Zaproś tylu Adminów i Viewerów, ilu potrzebujesz. Zobacz [Zaproś zespół](https://docs.uavmatrix.com/pl/fleet-manager/team/).

### Jakie są role?

**Owner**, **Admin** i **Viewer**. Nie ma roli „Member”. Zobacz [Role i uprawnienia](https://docs.uavmatrix.com/pl/fleet-manager/team/roles-and-permissions/).

### Skąd bierze się kod parowania?

Z drona. W UAVcast-Pro otwórz **Fleet Management → Connect to Fleet Manager**. Pojawi się 8-cyfrowy kod ważny przez 5 minut. Wpisujesz go w Fleet Manager w **Fleet → Connect a drone**. Zobacz [Dodaj pierwszego drona](https://docs.uavmatrix.com/pl/fleet-manager/pair-uav/).

### Czy Fleet Manager działa przez 4G/LTE?

Tak. Dron łączy się z Fleet Manager na zewnątrz, na TCP 8883, więc działa za NAT operatora bez publicznego IP. Operator nie może blokować portu 8883.

### Czy potrzebuję VPN?

Nie. Fleet Manager nie prowadzi już własnej sieci VPN. Pokazuje, mapuje i steruje dronami przez ich zaszyfrowane połączenie, bez żadnej konfiguracji. Aby lecieć z MavCraft, połącz się przez bezpośredni link drona, który nie wymaga VPN. Tylko QGroundControl i Mission Planner potrzebują sieci do drona; do tego używasz własnego VPN drona, Tailscale lub ZeroTier. Zobacz [Podłącz stację naziemną](https://docs.uavmatrix.com/pl/fleet-manager/connect-gcs/).

### Czy jedna stacja naziemna może odbierać kilka dronów?

Tak. W MavCraft połącz każdego drona przez jego Connect ID. Dla QGroundControl lub Mission Planner przez własny VPN dodaj w UAVcast-Pro miejsce docelowe dla każdego drona, z osobnymi portami. Zobacz [Strumieniowanie do wielu stacji naziemnych](https://docs.uavmatrix.com/pl/guides/multiple-ground-stations/).

### Czy mogę używać własnej sieci ZeroTier lub Tailscale?

Tak. Skonfiguruj Tailscale lub ZeroTier w UAVcast-Pro, a Fleet Manager nie ruszy tej sieci. Parowanie nie ma już kroku VPN, a Fleet Manager nie prowadzi już własnej sieci VPN, więc to twoja sieć umożliwia QGroundControl lub Mission Planner dotarcie do drona.

### Czy to działa z ArduPilot i PX4?

Fleet Manager współpracuje z każdym kontrolerem lotu MAVLink, z którym rozmawia UAVcast-Pro, czyli z ArduPilot lub PX4: mapa na żywo, telemetria, status i terminal działają tak samo. Elementy sterowania trybami lotu używają trybów ArduPilot dla Copter, Plane, Rover i Sub, a lista poleceń misji odpowiada nazwom ArduPilot. Na PX4 zmieniaj więc tryby i planuj misje w swojej stacji naziemnej.

### Czy mogę sterować dronem wyłącznie z Fleet Manager?

Fleet Manager może zmieniać tryby, uzbrajać oraz uruchamiać, wstrzymywać i zatrzymywać misje. Nie jest przeznaczony do ręcznego sterowania drążkami. Zawsze utrzymuj pilota ze stacją naziemną lub nadajnikiem RC w kontroli i przestrzegaj lokalnych przepisów.

### Jak długo przechowywana jest historia lotów?

Domyślnie do 1 roku. Owner i Admin mogą skrócić ten okres do 7, 14, 30, 60 lub 90 dni albo do 6 miesięcy. Zobacz [Historia lotów](https://docs.uavmatrix.com/pl/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Czy mogę eksportować logi lotów?

Nie, na razie. Fleet Manager odtwarza loty na mapie, ale nie eksportuje plików ani nie przechowuje plików `.tlog`, DataFlash ani wideo.

### Czy Fleet Manager wysyła alerty e-mailem?

Jeszcze nie. Status jest pokazywany na żywo na mapie, na liście floty i na stronach UAV. Zobacz [Wskaźniki statusu i powiadomienia](https://docs.uavmatrix.com/pl/fleet-manager/alerts-and-status/).

### Co się dzieje, gdy dron traci połączenie?

Po 20 sekundach bez danych dron jest pokazywany jako **OFFLINE** i łączy się ponownie sam, gdy jego łącze wróci. O tym, co zrobi statek, decydują failsafe kontrolera lotu; Fleet Manager nie wysyła żadnych poleceń przy utracie połączenia.

### Jak przenieść drona do innej organizacji?

Usuń go z obecnej organizacji (to kasuje jego historię tam), a następnie sparuj go z nową. Zobacz [Ponowne parowanie, usuwanie lub przenoszenie drona](https://docs.uavmatrix.com/pl/fleet-manager/fleet/remove-or-transfer/).

### Kupiłem licencje na inny e-mail. Co teraz?

Zaproś ten adres e-mail do organizacji albo poproś pomoc techniczną o dodanie go jako dodatkowego e-maila licencyjnego na twoim koncie. Zobacz [Licencje kupione na innym e-mailu](https://docs.uavmatrix.com/pl/fleet-manager/licenses/#licenses-bought-with-another-email).

### Czy jest aplikacja mobilna?

Jest przyjazny dla telefonu [widok Lite](https://docs.uavmatrix.com/pl/fleet-manager/lite-view/) w przeglądarce.

### Czy moje dane są bezpieczne?

Każdy dron ma własny certyfikat klienta TLS i łączy się z Fleet Manager przez własne szyfrowane połączenie, a role są egzekwowane po stronie serwera. Zobacz [Bezpieczeństwo i prywatność](https://docs.uavmatrix.com/pl/fleet-manager/security/).

Source: https://docs.uavmatrix.com/pl/fleet-manager/faq/
