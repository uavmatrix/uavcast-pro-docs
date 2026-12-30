# Dron je v aplikaci Fleet Manager offline

> Spárovaný dron ukazuje Offline nebo Nutné nové párování v aplikaci Fleet Manager? Zkontrolujte internet dronu, odchozí port 8883, Správu flotily v UAVcast-Pro a licenci.

Dron je spárován, ale aplikace Fleet Manager ho zobrazuje jako **Offline** (šedě na mapě flotily), jeho telemetrie je zamrzlá, nebo u něj svítí štítek **Nutné nové párování**.

Aplikace Fleet Manager označí dron jako offline, když od něj 20 sekund nic nepřišlo. Dron s aplikací Fleet Manager komunikuje šifrovaným spojením MQTT přes vlastní internetové připojení.

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Offline, a v UAVcast-Pro je u Správy flotily Odpojeno | Dron nemá internet, nebo je blokovaný port 8883 | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Štítek Nutné nové párování, nebo Tento dron musí být spárován znovu | Dron má starý certifikát | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline hned po přeinstalaci nebo resetu UAVcast-Pro | Párování na dronu bylo zrušeno | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, ale bez polohy a baterie | Řídicí jednotka není připojena k UAVcast-Pro | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Kontrola 1: Připojení dronu k aplikaci Fleet Manager

1. Otevřete UAVcast-Pro na dronu a přejděte na **Správa flotily**. U **Připojení k Fleet** uvidíte **Připojeno** nebo **Odpojeno** a také **Naposledy připojeno**.
2. Pokud je **Odpojeno**, zkontrolujte, zda má dron internet: řádek **Mobilní síť** na přehledu nebo `curl -I https://fleet-manager.uavmatrix.com` na zařízení. Nejdřív opravte spojení podle článku [Modem 4G je připojen, ale bez internetu](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/).
3. Dron musí umět otevřít **odchozí TCP spojení na portu 8883** (MQTT přes TLS). Některé firemní sítě, veřejné Wi-Fi a některé tarify SIM pro IoT povolují jen webové porty. Zkuste jinou síť, nebo požádejte poskytovatele, aby port 8883 otevřel.
4. Zkontrolujte datum a čas v zařízení příkazem `date`. Spojení používá certifikáty, které selžou na zařízení se špatným časem.
5. Ověřte, že licence na dronu je stále aktivní (**Aplikace → Správa licencí**).

## Kontrola 2: Nutné nové párování

Aplikace Fleet Manager změnila způsob připojení dronů a drony spárované před touto změnou je nutné spárovat ještě jednou. Nic se neztratí: dron si zachová název i historii a v aplikaci Fleet Manager ho nemusíte odstraňovat.

1. V UAVcast-Pro na dronu otevřete **Správa flotily**, stiskněte **Odpojit od Fleet** a potvrďte.
2. Stiskněte **Připojit k Fleet Manager**. Objeví se osmimístný **Párovací kód** s odpočtem.
3. V aplikaci Fleet Manager přejděte na **Flotila → Spárovat zařízení**, vyberte organizaci a zadejte kód.

## Kontrola 3: Dron ztratil párování

Přeinstalace s resetem databáze, **Resetovat databázi** nebo **Odpojit od Fleet** odstraní párování na dronu, takže dron přestane hlásit. Spárujte ho znovu jako v kontrole 2. Párování do stejné organizace použije existující záznam dronu.

## Kontrola 4: Online, ale bez telemetrie

Poloha, baterie a letový režim pocházejí z řídicí jednotky. Pokud je dron online, ale tato pole jsou prázdná, UAVcast-Pro neslyší řídicí jednotku: viz [Chybí heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/).

## Pořád offline?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) z dronu s vybraným **Všechny logy** a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s názvem dronu a organizací. Další problémy s aplikací Fleet Manager jsou popsané v článku [Řešení problémů v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/).

Související: [Párování s aplikací Fleet Manager v UAVcast-Pro](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/
