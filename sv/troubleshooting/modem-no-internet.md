# 4G-modem anslutet men inget internet

> LTE-modemet visar signal och operatör men drönaren saknar internet? Kontrollera modemtyp, APN, SIM-PIN och data, nätverksprioritet och standardrutten.

Sidan **Modem** visar signal, en operatör och kanske en IP-adress, men drönaren når inte internet: VPN:et ansluter inte, licensen kan inte kontrolleras, och video och telemetri når aldrig markstationen över LTE.

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Inget modem anslutet | Linux ser inte modemet, eller så saknar det ström | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/#check-1) |
| Fel som nämner ett HiLink-modem, eller ingen knapp Anslut för en USB-sticka | Fel modemtyp | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/#check-2) |
| Registrerad i nätet, men ingen IPv4-adress | Fel APN, fel PIN-kod eller ingen data på SIM-kortet | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/#check-3) |
| Modemet har en IP-adress, men internettrafiken går fortfarande via Wi-Fi | Nätverksprioriteten gynnar Wi-Fi | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/#check-4) |
| Fungerar hemma men inte ute i fält (eller tvärtom) | Roaming, täckning, eller ett hemnät på modemets undernät | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/#check-5) |

![UAVcast-Pro-sidan Modem med Traditionellt (PPP) valt och panelen Inget modem anslutet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Sidan Modem med Traditionellt (PPP) valt och inget modem inkopplat. När ett modem är anslutet visar kortet till höger signalkvalitet, status, operatör och IPv4-uppgifter.*

## Hittas modemet?

Om sidan säger **Inget modem anslutet**:

1. Kontrollera att modemets strömlampa är tänd och att det sitter stadigt i en USB-port.
2. Ett modem kan dra mer ström än en Raspberry Pi:s USB-port klarar av. Håll koll på raden **Strömförsörjning** i översikten. Om den säger **Spänningen är för låg – använd en starkare strömförsörjning** åtgärdar du strömmen först: [Låg spänning och nedstrypning](https://docs.uavmatrix.com/sv/troubleshooting/undervoltage-and-throttling/).
3. På Pi:n kör du `lsusb` för att se modemet och `mmcli -L` för att se om ModemManager hittade det. Ett HiLink-modem syns inte i `mmcli`. Det visas i stället som ett nätverksgränssnitt i `ip addr`.

Modemet visas på sidan av sig självt när det har hittats.

## Välj rätt modemtyp

Det finns två sorters USB-modem, och **Modemtyp** måste stämma med ditt.

|  | **HiLink** | **Traditionellt (PPP)** |
| --- | --- | --- |
| Så ser Linux det | En nätverksadapter (modemet är en liten router) | Ett modem som hanteras av ModemManager |
| Vem ansluter | Modemet själv, automatiskt | UAVcast-Pro, med knapparna **Anslut** och **Koppla från** |
| Exempel från Huawei | E3372**h** | E3372**s** |

Väljer du **Traditionellt (PPP)** för ett HiLink-modem säger loggen *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Ändra **Modemtyp** så försvinner felet.

## APN, PIN-kod och SIM-kortet

För ett modem av typen **Traditionellt (PPP)**:

1. Lämna **Access Point Name (APN, valfritt)** tomt först. UAVcast-Pro provar då nätets standard-APN och kända APN:er för SIM-kortet, och kommer ihåg den som fungerar (*Found a working … it will be used from now on* i loggen).
2. Om det misslyckas anger du APN:et som operatören ger för mobildata. Vissa operatörer kräver också **Användarnamn (valfritt)** och **Lösenord (valfritt)**.
3. Har SIM-kortet en PIN-kod anger du den under **PIN-kod (valfritt)**, eller stänger av PIN-koden genom att sätta SIM-kortet i en telefon. **Upplåsning krävs** under **Modeminformation** visar om SIM-kortet är låst.
4. Sätt SIM-kortet i en telefon och kontrollera att mobildata fungerar och att abonnemanget har data kvar.

För ett **HiLink**-modem ställs APN in på modemets egna webbsida, oftast på `http://192.168.8.1`. Öppna den från Pi:n, eller anslut modemet till en bärbar dator.

> **UAVcast-Pro fortsätter att försöka**
>
> Ett traditionellt modem ansluter vid start och återansluter av sig självt efter att signalen har tappats. Om ett modem ansluter utan att få någon adress växlar UAVcast-Pro det till råa IP-läget och försöker igen. Ge det en minut efter start innan du ändrar inställningar.

## Gör modemet till standardrutt

Om Pi:n även är ansluten via Wi-Fi eller Ethernet går trafiken ut via gränssnittet med prioritet, inte nödvändigtvis via modemet.

1. Gå till **Nätverk**.
2. Under **Nätverksprioritet** väljer du **Modemprioritet (utomhusläge)** före flygning. **WiFi-prioritet (inomhusläge)** sparar mobildata hemma men skickar allt via Wi-Fi.
3. Under **Nätverksgränssnitt** kontrollerar du att modemgränssnittet är markerat som **Standard** och att **Standard-gateway** visar *via* modemgränssnittet.

![Sidan Nätverk med Nätverksprioritet på Auto och gränssnittstabellen som visar wlan0 som standard](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Sidan Nätverk med Auto (systemstandard) aktivt och Wi-Fi (wlan0) som standardrutt. Välj Modemprioritet (utomhusläge) här för att skicka trafiken via modemet.*

Testa från Pi:n enbart över modemet:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Traditionellt modem (gränssnittsnamnet kan vara annat)
ip route                     # första raden med "default via" är rutten som används
```

## Problem som bara uppstår ute i fält

- **Roaming**: ett SIM-kort som används utomlands kan behöva att operatören aktiverar roaming. Kontrollera i en telefon med samma SIM-kort.
- **Täckning**: titta på **Signalkvalitet** och **Teknik**. Vissa IoT-SIM-kort fungerar bara på vissa band eller tekniker.
- **Krock i undernät**: HiLink-modem delar ut `192.168.8.x`. Om ditt hem- eller kontorsnät också använder `192.168.8.0/24` slutar routningen att fungera. Ändra LAN-nätet eller modemets undernät.

## Fortfarande inget internet?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **Modemhanterare** valt, lägg till utdatan från `mmcli -m 0` och `ip route` och skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tillsammans med modemmodell och operatör.

Relaterat: [Mobilmodem](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/) · [Nätverk](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/
