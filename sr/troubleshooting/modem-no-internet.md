# 4G modem je povezan, ali nema interneta

> LTE modem pokazuje signal i operatora, ali dron nema internet? Proverite tip modema, APN, PIN za SIM i podatke, prioritet mreže i podrazumevanu rutu.

Stranica **Modem** prikazuje signal, operatora i možda IP adresu, ali dron ne može do interneta: VPN se ne povezuje, licenca ne može da se proveri, a video i telemetrija ne stižu do zemaljske stanice preko LTE-a.

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Nijedan modem nije povezan | Linux ne vidi modem, ili mu nedostaje napajanje | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/#check-1) |
| Greška koja pominje HiLink modem, ili nema dugmeta Poveži za USB modem | Pogrešna vrsta modema | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/#check-2) |
| Prijavljen na mreži, ali nema IPv4 adrese | Pogrešan APN, PIN ili nema podataka na SIM-u | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/#check-3) |
| Modem ima IP adresu, ali internet i dalje ide preko Wi-Fi-ja | Prioritet mreže daje prednost Wi-Fi-ju | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/#check-4) |
| Radi kod kuće, a na terenu ne (ili obrnuto) | Roming, pokrivenost ili kućna mreža na podmreži modema | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/#check-5) |

![Stranica Modem programa UAVcast-Pro sa izabranim Tradicionalni (PPP) i panelom Nijedan modem nije povezan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stranica Modem sa izabranim Tradicionalni (PPP) i bez priključenog modema. Kad je modem povezan, kartica desno prikazuje kvalitet signala, stanje, operatora i podatke o IPv4 adresi.*

## Provera 1: Da li je modem prepoznat?

Ako stranica prikazuje **Nijedan modem nije povezan**:

1. Proverite da lampica napajanja na modemu svetli i da je čvrsto priključen u USB port.
2. Modem može da troši više struje nego što USB port Raspberry Pi-ja može da obezbedi. Pratite red **Napajanje** na kontrolnoj tabli. Ako piše **Napon je prenizak - koristite jače napajanje**, prvo rešite napajanje: [Nizak napon i usporavanje](https://docs.uavmatrix.com/sr/troubleshooting/undervoltage-and-throttling/).
3. Na Pi-ju pokrenite `lsusb` da vidite modem, i `mmcli -L` da vidite da li ga je ModemManager našao. HiLink modem se ne pojavljuje u `mmcli`. Umesto toga pojavljuje se kao mrežni interfejs u `ip addr`.

Modem se sam pojavi na stranici kad bude prepoznat.

## Provera 2: Izaberite ispravan tip modema

Postoje dve vrste USB modema, a **Vrsta modema** mora da odgovara vašem.

|  | **HiLink** | **Tradicionalni (PPP)** |
| --- | --- | --- |
| Kako ga Linux vidi | Mrežni adapter (modem je mali ruter) | Modem kojim upravlja ModemManager |
| Ko uspostavlja vezu | Sam modem, automatski | UAVcast-Pro, dugmadima **Poveži** i **Prekini vezu** |
| Primer za Huawei | E3372**h** | E3372**s** |

Ako za HiLink modem izaberete **Tradicionalni (PPP)**, u zapisu piše *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Promenite **Vrsta modema** i greška nestaje.

## Provera 3: APN, PIN i SIM

Za modem **Tradicionalni (PPP)**:

1. Prvo ostavite polje **Naziv pristupne tačke (APN, neobavezno)** prazno. UAVcast-Pro tada proba podrazumevani APN vaše mreže i poznate APN-ove za SIM, i pamti onaj koji radi (*Found a working … it will be used from now on* u zapisu).
2. Ako to ne uspe, unesite APN koji vam operater navodi za mobilne podatke. Neki operateri traže i **Korisničko ime (neobavezno)** i **Lozinku (neobavezno)**.
3. Ako SIM ima PIN, unesite ga u **PIN kod (neobavezno)**, ili ga isključite tako što SIM stavite u telefon. **Potrebno otključavanje** pod **Podaci o modemu** pokazuje da li je SIM zaključan.
4. Stavite SIM u telefon i proverite da mobilni podaci rade i da u paketu ima još podataka.

Za HiLink modem APN se podešava na sopstvenoj veb-stranici modema, obično na `http://192.168.8.1`. Otvorite je sa Pi-ja ili priključite modem na laptop.

> **UAVcast-Pro nastavlja da pokušava**
>
> Tradicionalni modem se povezuje pri pokretanju i sam se ponovo povezuje posle gubitka signala. Ako se modem poveže, ali ne dobije adresu, UAVcast-Pro ga prebacuje u raw-IP režim i pokušava ponovo. Sačekajte minut posle pokretanja pre nego što menjate podešavanja.

## Provera 4: Postavite modem kao podrazumevanu rutu

Ako je Pi i na Wi-Fi-ju ili Ethernetu, saobraćaj izlazi preko interfejsa sa prioritetom, a to nije nužno modem.

1. Idite na stranicu **Mreže**.
2. Pod **Prioritet mreže** izaberite **Prioritet modema (režim na otvorenom)** pre leta. **Prioritet WiFi mreže (režim u zatvorenom)** štedi mobilne podatke kod kuće, ali sve šalje preko Wi-Fi-ja.
3. U **Mrežni interfejsi** proverite da je interfejs modema označen kao **Podrazumevani** i da **Podrazumevani mrežni prolaz** pokazuje *via* interfejs modema.

![Stranica Mreže sa prioritetom mreže postavljenim na Automatski i tabelom interfejsa na kojoj je wlan0 podrazumevani](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Stranica Mreže sa aktivnim Automatski (podrazumevano sistemsko) i Wi-Fi (wlan0) kao podrazumevanom rutom. Ovde izaberite Prioritet modema (režim na otvorenom) da saobraćaj ide preko modema.*

Proverite sa Pi-ja samo preko modema:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Tradicionalni modem (naziv interfejsa može da se razlikuje)
ip route                     # prva linija „default via“ je ruta koja se koristi
```

## Provera 5: Problemi koji se javljaju samo na terenu

- **Roming**: SIM koji se koristi u inostranstvu možda treba da operater uključi za roming. Proverite u telefonu sa istim SIM-om.
- **Pokrivenost**: pogledajte **Kvalitet signala** i **Tehnologija**. Neke IoT SIM kartice rade samo na određenim opsezima ili tehnologijama.
- **Sukob podmreža**: HiLink modemi dodeljuju adrese `192.168.8.x`. Ako vaša kućna ili kancelarijska mreža takođe koristi `192.168.8.0/24`, rutiranje se kvari. Promenite LAN ili podmrežu modema.

## Još uvek nema interneta?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **Menadžer modema**, dodajte ispis komandi `mmcli -m 0` i `ip route` i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** uz model modema i mobilnog operatera.

Srodno: [Mobilni modem](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/) · [Mreže](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/
