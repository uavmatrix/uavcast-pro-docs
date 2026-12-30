# Pripojenie riadiacej jednotky letu

> Pripojte Pixhawk alebo akúkoľvek inú riadiacu jednotku ArduPilot či PX4 k UAVcast-Pro cez USB alebo UART, s automatickým zisťovaním portu a prenosovej rýchlosti a živou kontrolou spojenia.

UAVcast-Pro číta MAVLink z vašej riadiacej jednotky letu (ArduPilot, PX4 alebo akýkoľvek iný autopilot s MAVLink) cez USB alebo UART (port TELEM) a preposiela ho každej pozemnej stanici, ktorú pridáte. Keď sú **Port** a **Prenosová rýchlosť** na **Automaticky**, čo je predvolené, riadiacu jednotku letu nájde sama, zapamätá si, čo fungovalo, a po reštarte, výpadku USB alebo neskorom zapnutí napájania sa znovu pripojí. Nájdete to v **Riadiaca jednotka letu → Pripojenie**.

![Stránka Riadiaca jednotka letu → Pripojenie so stavom Pripojené, kontrolou pripojenia so štyrmi splnenými krokmi a panelom MAVLink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Riadiaca jednotka letu → Pripojenie s USB spojením na Pixhawk.*

## Pripojenie cez USB

1. Pripojte USB port riadiacej jednotky letu k palubnému počítaču kábľom, ktorý prenáša dáta.
2. Otvorte **Riadiaca jednotka letu → Pripojenie** a v časti **Typ spojenia** vyberte **USB**.
3. Nechajte **Port** na **Automaticky**. Pri USB sa prenosová rýchlosť nepoužíva.
4. Ak panel stavu hlási **Spojenie zastavené**, vyberte **Pripojiť**.

Do niekoľkých sekúnd stav zobrazí **PRIPOJENÉ** s typom vozidla a ID systému, napríklad *Pripojené k štvorvrtuľníku (system 1) na ArduPilot fmuv2 (ttyACM0)*.

## Pripojenie cez port TELEM (UART)

1. Zapojte port TELEM: riadiaca jednotka letu **TX → RX** na palubnom počítači, **RX → TX** a **GND → GND**. Ak má každá doska vlastné napájanie, nepripájajte 5 V.
2. Na riadiacej jednotke letu nastavte port na MAVLink 2: pre TELEM2 je to `SERIAL2_PROTOCOL = 2`. Poznačte si `SERIAL2_BAUD`.
3. V UAVcast-Pro vyberte v časti **Typ spojenia** možnosť **UART / sériové**.
4. Nechajte **Port** a **Prenosovú rýchlosť** na **Automaticky**, alebo vyberte port (na Raspberry Pi je GPIO UART označený ako **odporúčané**) a prenosovú rýchlosť, ktorá zodpovedá `SERIALx_BAUD`.
5. Ak je spojenie zastavené, vyberte **Pripojiť**.

Zmeny sa uplatnia okamžite. Nič nemusíte reštartovať.

> **Automatická prenosová rýchlosť**
>
> V automatickom režime UAVcast-Pro skúša 57600, 115200, 921600, 1500000, 460800, 230400 a 500000 baudov, pričom začína poslednou rýchlosťou, ktorá fungovala. Ak 20 sekúnd nechodia heartbeaty, hoci dáta stále prichádzajú (napríklad po zmene `SERIALx_BAUD`), UAVcast-Pro hľadá znova.

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Spojenie zapnuté** | Zapnuté | Zapnuté, vypnuté | Vypnutie uvoľní sériový port a zastaví telemetriu pre všetky pozemné stanice. |
| **Typ spojenia** | **USB** | **USB**, **UART / sériové** | Určuje, ktoré porty hľadá **Automaticky**. |
| **Port** | **Automaticky** | **Automaticky**, zistený port, **Vlastná cesta…** | Automaticky uprednostňuje stabilnú cestu `/dev/serial/by-id/…` a ak sa číslo zariadenia zmení, sleduje ho. Vlastná cesta prijme ľubovoľné zariadenie, napríklad `/dev/ttyAMA0`. Porty, ktoré používa iný program, zobrazia *používa …*. |
| **Prenosová rýchlosť** | **Automaticky** | **Automaticky** alebo pevná rýchlosť | Pri USB sa ignoruje. Pri pevnej hodnote musí zodpovedať `SERIALx_BAUD`. |

## Čítanie panela stavu

| Stav | Význam |
| --- | --- |
| **Pripojené** | Heartbeaty prichádzajú. **Pripojené**, **Posledný heartbeat** a **Automatické opätovné pripojenia** ukazujú zdravie spojenia. |
| **Čaká sa na zariadenie** | Port neexistuje. Riadiaca jednotka letu je odpojená, bez napájania alebo sa ešte štartuje. |
| **Zisťuje sa prenosová rýchlosť** | Skúšajú sa prenosové rýchlosti (*Skúša sa 115200 baud (2 z 7)*). |
| **Žiadny heartbeat** | Port je otvorený, ale neprichádza žiadny platný MAVLink: zlá prenosová rýchlosť, zamenené TX/RX alebo port nie je nastavený na MAVLink. |
| **Znovu sa pripája** | Spojenie sa prerušilo a samo sa obnovuje. |
| **Hľadá sa** | **Automatické zistenie** prehľadáva každý port a každú rýchlosť. Môže to trvať až minútu. |
| **Vypnuté** / **Zastavené** | Spojenie je vypnuté alebo zastavené. Vyberte **Pripojiť**. |

### Kontrola pripojenia

Karta **Kontrola pripojenia**, ktorá sa aktualizuje každú sekundu, sleduje dáta od kábla až k pozemnej stanici. Problémom je prvý riadok, ktorý nie je zelený:

1. **Riadiaca jednotka letu je pripojená** (USB) alebo **Sériový port je dostupný** (UART). *Nezistené* zvyčajne znamená nabíjací USB kábel bez dátových vodičov alebo žiadne napájanie.
2. **Signál na vedení**: na port prichádzajú bajty.
3. **Čitateľné údaje riadiacej jednotky letu**: bajty sa dekódujú ako MAVLink. *% poškodených* ukazuje na uvoľnený alebo dlhý kábel, chýbajúcu zem alebo šum z napájacích káblov.
4. **Riadiaca jednotka letu odpovedá**: heartbeaty z vozidla.
5. **Odosielanie na pozemnú stanicu**: pakety za sekundu pre každý zapnutý cieľ, alebo *Nie je nastavená žiadna pozemná stanica*.

### Automatické zistenie

**Automatické zistenie** pozastaví spojenie, počúva na každom sériovom porte pri každej prenosovej rýchlosti, uloží port a rýchlosť, ktoré nájde, a spojenie s nimi spustí. Použite ho, ak neviete, aký port alebo prenosovú rýchlosť riadiaca jednotka letu používa. **Zobraziť, čo sa skúšalo** vypíše každý pokus.

## Panel MAVLink Inspector

Pravý stĺpec zobrazuje živý stav vozidla: spojenie, **Informácie o failsafe GCS**, **Informácie o vozidle** (typ, riadiaca jednotka, letový režim, stav armovania), **Stav batérie**, **Informácie o GPS** a letové údaje. Ak panel zobrazí **Upozornenie – failsafe je vypnutý**, riadiaca jednotka letu nemá failsafe GCS. Zapnite ho (`FS_GCS_ENABLE` v ArduPilot) skôr, ako budete lietať cez mobilné spojenie.

## Bezpečnosť: žiadny otvorený port telemetrie

UAVcast-Pro neprijíma prichádzajúce telemetrické spojenia. Server TCP na porte 5760, ktorý zvyčajne otvára mavlink-router, je vypnutý, takže telemetriu dostanú iba pozemné stanice, ktoré pridáte na [Pozemných riadiacich staniciach](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/), a iba keď je zapnuté **Zapnúť telemetriu**.

> **Prechod zo staršej verzie**
>
> Staršie verzie mali predvolene `/dev/ttyACM0` pri 57600 baudoch a prijímali TCP spojenia na porte 5760. Od verzie v6.4.3 sa každé zariadenie raz prepne na **Automaticky**, pričom ako prvý sa skúša starý port a rýchlosť. Od verzie v6.5.0 je TCP 5760 zatvorený: pridajte svoj počítač ako pozemnú stanicu a pripojte sa cez UDP.

## Súvisiace témy

- [Korekcie NTRIP / RTK](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektory: posielanie vlastných údajov zo senzorov do MAVLink](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/injectors/)
- [Pozemné riadiace stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/)
- [Riešenie problémov: žiadny heartbeat MAVLink](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/
