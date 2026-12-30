# Podłącz stację naziemną

> Po sparowaniu Fleet Manager pokazuje drona bez VPN i bez żadnej konfiguracji. Lataj nim z MavCraft przez bezpośredni link drona albo z QGroundControl lub Mission Planner przez własny VPN drona.

Gdy dron jest [sparowany](https://docs.uavmatrix.com/pl/fleet-manager/pair-uav/), Fleet Manager pokazuje go już na mapie na żywo, przesyła jego telemetrię i pozwala nim sterować — bez VPN i bez żadnej konfiguracji. To połączenie działa przez zaszyfrowane łącze samego drona, więc w większości zespołów **nie trzeba tu nic więcej robić**: Fleet Manager jest twoją stacją naziemną, w przeglądarce.

Reszta tej strony jest potrzebna tylko wtedy, gdy chcesz też lecieć dronem z osobnego oprogramowania stacji naziemnej na własnym komputerze.

> **Sieć VPN Fleet Manager została wycofana**
>
> Fleet Manager nie prowadzi już prywatnej sieci VPN dla twojej organizacji. Drony łączą się z Fleet Manager przez własne zaszyfrowane połączenie, a stacja naziemna łączy się albo przez bezpośredni link drona, albo przez własny VPN drona, jak niżej. Własna sieć Tailscale lub ZeroTier drona, skonfigurowana w UAVcast-Pro, nadal działa.

## Lataj z MavCraft

[MavCraft](https://docs.uavmatrix.com/pl/mavcraft/) to aplikacja stacji naziemnej UAVmatrix dla Windows, macOS i Linux. Łączy się bezpośrednio z dronem przez jego **bezpośredni link** — bez VPN, bez przekierowania portów i bez konieczności otwierania czegokolwiek w routerze.

1. **Skopiuj Connect ID drona.** W Fleet Manager otwórz **Connect GCS** w pasku bocznym. Każdy twój dron pokazuje **Connect ID**, czyli kod identyfikujący jego bezpośredni link. Skopiuj Connect ID drona, którym chcesz lecieć.
2. **Dodaj połączenie w MavCraft.** W MavCraft dodaj połączenie i wklej Connect ID. (Otwarcie karty **Open in MavCraft** drona w Fleet Manager wpisze Connect ID za ciebie.)
3. **Zatwierdź stację naziemną na dronie.** Otwórz UAVcast-Pro, przejdź do **Ground Control Stations** i w sekcji **Direct link** wybierz **Allow** przy oczekującej stacji naziemnej. Potwierdź 6-cyfrowy kod, który pokazuje MavCraft.

MavCraft odbiera teraz wideo i telemetrię drona przez bezpośredni link. Każda stacja naziemna jest zatwierdzana osobno dla każdego drona, więc nikt nie dotrze do drona innego operatora.

## Lataj z QGroundControl lub Mission Planner

QGroundControl i Mission Planner łączą się z dronem przez sieć prywatną, a nie przez bezpośredni link. Fleet Manager już jej nie udostępnia, więc użyj **własnego VPN drona**:

1. **Włącz VPN w UAVcast-Pro.** Na dronie otwórz UAVcast-Pro i włącz **Tailscale** lub **ZeroTier** w ustawieniach VPN. Zobacz [Dron przez 4G z VPN](https://docs.uavmatrix.com/pl/uavcast-pro/connectivity/vpn/).

2. **Połącz stację naziemną z tą samą siecią.** Dołącz laptop z QGroundControl lub Mission Planner do tej samej sieci tailnet Tailscale lub sieci ZeroTier, aby miał wspólny prywatny adres z dronem.

3. **Wyślij do niej strumienie.** W UAVcast-Pro otwórz **Ground Control Stations** i dodaj adres VPN laptopa jako miejsce docelowe wraz z jego portami telemetrii i wideo. Zobacz [Wysyłaj telemetrię i wideo drona do stacji naziemnej](https://docs.uavmatrix.com/pl/uavcast-pro/ground-stations/).

4. **Podłącz oprogramowanie stacji naziemnej.**

   - **QGroundControl:** telemetria na UDP 14550 łączy się automatycznie. W sprawie wideo otwórz **Application Settings → Video**, ustaw **Source** na **UDP h.264 Video Stream** i port UDP na ten, który ustawiłeś w UAVcast-Pro.
   - **Mission Planner:** w liście połączeń wybierz **UDP**, kliknij **Connect** i wpisz port telemetrii.

Informacje o kilku dronach na jednym laptopie oraz o układzie portów znajdziesz w: [Strumieniowanie do wielu stacji naziemnych](https://docs.uavmatrix.com/pl/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/pl/fleet-manager/connect-gcs/
