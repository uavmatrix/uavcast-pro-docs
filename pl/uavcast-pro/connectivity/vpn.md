# VPN

> Umieść drona i stację naziemną w jednej prywatnej sieci dzięki własnej sieci Tailscale lub ZeroTier, aby telemetria i wideo działały przez 4G/LTE.

Przez 4G/LTE dron dostaje od operatora komórkowego adres, którego stacja naziemna nie może osiągnąć. VPN to rozwiązuje: dron i stacja naziemna dołączają do tej samej prywatnej sieci i dostają na niej stałe adresy, niezależnie od tego, gdzie się znajdują i jakiej sieci używają. Otwórz **Sieć Prywatna VPN** w pasku bocznym.

UAVcast-Pro dołącza drona do twojego własnego tailnetu **Tailscale** albo sieci **ZeroTier**. Wybierz tę, której już używasz, albo tę, którą najłatwiej skonfigurować w twoim zespole.

![Strona Sieć Prywatna VPN z włączonym VPN, wybranym Tailscale i sekcją Informacje o VPN ze statusem Not Connected](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Sieć Prywatna VPN z wybranym Tailscale na dronie, który nie jest jeszcze zalogowany.*

> **Fleet Manager nie prowadzi już własnej sieci VPN**
>
> Fleet Manager pokazuje twoje drony na mapie na żywo i steruje nimi przez zaszyfrowane połączenie każdego drona, bez żadnego VPN do skonfigurowania. VPN na tej stronie służy tylko do wysyłania telemetrii i wideo prosto do stacji naziemnej, takiej jak QGroundControl czy Mission Planner. Aby lecieć sparowanym dronem ze stacji naziemnej, zobacz [Podłącz stację naziemną do Fleet Manager](https://docs.uavmatrix.com/pl/fleet-manager/connect-gcs/).

## Którego rozwiązania użyć?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Konto | Twoje własne konto Tailscale | Twoja własna sieć ZeroTier (zarządzana samodzielnie) |
| Konfiguracja na dronie | Logowanie linkiem w przeglądarce albo kluczem uwierzytelniającym | Wklejenie identyfikatora sieci |
| Stacje naziemne | Dołączenie do Twojego tailnetu | Dołączenie do Twojej sieci |
| Najlepsze dla | Zespołów, które już korzystają z Tailscale | Zespołów, które już korzystają z ZeroTier |

Dron może w danym momencie należeć do jednej sieci VPN ustawianej na tej stronie.

> **Usługa UAVnet jest wycofywana**
>
> UAVnet, hostowany przez UAVmatrix kontroler ZeroTier pod adresem uavnet.uavmatrix.com, jest wycofywany. Jeśli Twoje drony korzystają z sieci UAVnet, przenieś je do własnej sieci Tailscale lub ZeroTier. Przycisk **Otwórz kontroler UAVNet** na tej stronie otwiera UAVnet.

## Tailscale

UAVcast-Pro instaluje Tailscale. Wybierz sposób logowania drona na jednej z dwóch kart.

**Logowanie w przeglądarce**

1. Ustaw **Włącz VPN** na **Tak** i wybierz **Tailscale** w **Usługi**.
2. Na karcie **Logowanie w przeglądarce** wybierz **Wygeneruj URL logowania**, a następnie **Uwierzytelnij to urządzenie**.
3. Zaloguj się do Tailscale w nowej karcie i zatwierdź urządzenie.
4. Wróć do UAVcast-Pro. Status zmieni się na **Połączono** i pokaże **IPv4 Address**, **Nazwa hosta** i **Tailnet**.

**Klucz Auth**

1. W [konsoli administracyjnej Tailscale](https://login.tailscale.com/admin/settings/keys) wygeneruj klucz uwierzytelniający. Ustaw go jako wstępnie zatwierdzony (pre-approved), a jako wielokrotnego użytku, jeśli konfigurujesz kilka dronów.
2. W UAVcast-Pro wybierz **Tailscale**, otwórz **Klucz Auth**, wklej klucz (`tskey-auth-…`) i opcjonalnie ustaw **Nazwa hosta (Opcjonalne)**.
3. Wybierz **Połącz używając klucza**.

Użyj tego przy dronach, do których nie masz pod ręką przeglądarki, albo przy konfigurowaniu wielu dronów w ten sam sposób.

Zainstaluj Tailscale na stacji naziemnej, zaloguj się do tego samego tailnetu i użyj jej adresu Tailscale (`100.x.y.z`) jako miejsca docelowego na stronie [Ground Control Stations](https://docs.uavmatrix.com/pl/uavcast-pro/ground-stations/).

Gdy połączenie jest aktywne, **Interfejs Wyłączony** wyłącza interfejs Tailscale bez wylogowania, **Interfejs Włączony** włącza go z powrotem, a **Wyloguj się** usuwa urządzenie z tailnetu.

## ZeroTier

Użyj tej opcji, jeśli prowadzisz własną sieć ZeroTier, na przykład w ZeroTier Central albo na własnym kontrolerze.

### Dołączenie drona

1. W UAVcast-Pro przejdź do **Sieć Prywatna VPN**.
2. Ustaw **Włącz VPN** na **Tak**.
3. W **Usługi** wybierz **ZeroTier**.
4. Wklej 16-znakowy identyfikator sieci do pola **ID Sieci** i wybierz **Dołącz do Sieci**.
5. Jeśli sieć jest prywatna, autoryzuj dron w kontrolerze ZeroTier. Panel **Sieć ZeroTier** pokaże wtedy **Połączono** i **IP urządzenia**.

**ACCESS_DENIED** oznacza, że członek nie jest jeszcze autoryzowany.

### Dołączenie stacji naziemnej

1. Zainstaluj [ZeroTier One](https://www.zerotier.com/download/) na komputerze stacji naziemnej.
2. Dołącz do tego samego identyfikatora sieci: w systemach Windows i macOS z ikony ZeroTier w zasobniku lub na pasku menu (**Join New Network**); w Linuksie poleceniem `sudo zerotier-cli join <network-id>`.
3. Autoryzuj ją w kontrolerze i zapisz adres IP, który otrzyma.

Na stronie [Ground Control Stations](https://docs.uavmatrix.com/pl/uavcast-pro/ground-stations/) ustaw **IP lub Host Docelowy** na adres IP **ZeroTier** stacji naziemnej. Telemetria i wideo płyną teraz przez VPN.

> **Przełączanie między Wi-Fi a 4G**
>
> ZeroTier i Tailscale wybierają najlepszą dostępną sieć. Możesz zacząć na Wi-Fi na polu, a łącze przejdzie na modem, gdy Wi-Fi zniknie z zasięgu, bez zmiany żadnego adresu.

## Opis ustawień

| Ustawienie | Domyślnie | Wartości | Uwagi |
| --- | --- | --- | --- |
| **Włącz VPN** | **Nie** | **Tak**, **Nie** |  |
| **Usługi** | **ZeroTier** | **ZeroTier**, **Tailscale** | Niedostępne, dopóki VPN nie jest włączony. |
| **ID Sieci** (ZeroTier) | puste | 16-znakowy identyfikator sieci ZeroTier | Z Twojego własnego kontrolera ZeroTier. |
| **Klucz Auth** (Tailscale) | puste | `tskey-auth-…` |  |
| **Nazwa hosta (Opcjonalne)** (Tailscale) | nazwa hosta systemu | tekst | Nazwa widoczna w konsoli administracyjnej Tailscale. |

## Rozwiązywanie problemów

| Objaw | Co sprawdzić |
| --- | --- |
| ZeroTier pokazuje **ACCESS_DENIED** | Autoryzuj członka w swoim kontrolerze ZeroTier. |
| Połączono, ale brak telemetrii na stacji naziemnej | Miejsce docelowe nadal używa adresu LAN. Użyj adresu VPN stacji naziemnej i zezwól na UDP 14550 oraz 5600 w jej zaporze. |
| *Brak informacji o VPN* | VPN jest wyłączony albo usługa nie działa. Sprawdź **Włącz VPN** i **Dziennik Działań**. |
| Logowanie Tailscale w przeglądarce pokazuje *No Authentication URL* | Zamiast tego użyj karty **Klucz Auth**. |

Interfejsy pojawiają się na stronie [Sieci](https://docs.uavmatrix.com/pl/uavcast-pro/connectivity/networks/) jako `zt…` (ZeroTier) albo `tailscale0`, oznaczone jako **VPN**.

Nadal masz problem? Zobacz [VPN połączony, ale do drona nie można dotrzeć](https://docs.uavmatrix.com/pl/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/pl/uavcast-pro/connectivity/vpn/
