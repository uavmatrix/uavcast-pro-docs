# 4G modem spojen, ali nema interneta

> LTE modem pokazuje signal i operatera, ali dron nema internet? Provjerite vrstu modema, APN, PIN i podatke na SIM-u, prioritet mreže i zadanu rutu.

Stranica **Modem** prikazuje signal, operatera i možda IP adresu, a dron ipak ne može doći do interneta: VPN se ne spaja, licenca se ne može provjeriti, a video i telemetrija preko LTE-a ne dolaze do zemaljske stanice.

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Modem nije spojen | Linux ne vidi modem ili mu nedostaje napajanje | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/#check-1) |
| Greška koja spominje HiLink modem, ili nema gumba Spoji za USB stick | Kriva Vrsta modema | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/#check-2) |
| Prijavljen na mreži, ali nema IPv4 adrese | Krivi APN, PIN ili nema podataka na SIM-u | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/#check-3) |
| Modem ima IP adresu, ali internet i dalje ide preko Wi-Fi-ja | Prioritet mreže favorizira Wi-Fi | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/#check-4) |
| Radi kod kuće, ne radi na terenu (ili obrnuto) | Roaming, pokrivenost ili kućna mreža na podmreži modema | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/#check-5) |

![Stranica Modem u UAVcast-Pro s odabranim Tradicionalni (PPP) i panelom Modem nije spojen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stranica Modem s odabranim Tradicionalni (PPP) i bez spojenog modema. Kad je modem spojen, desna kartica prikazuje kvalitetu signala, stanje, operatera i IPv4 podatke.*

## Provjera 1: Je li modem otkriven?

Ako stranica kaže **Modem nije spojen**:

1. Provjerite svijetli li lampica napajanja modema i čvrsto sjedi li u USB priključku.
2. Modem može povući više struje nego što USB priključak na Pi-ju daje. Pratite redak **Napajanje** na nadzornoj ploči. Ako piše **Prenizak napon - upotrijebite jače napajanje**, prvo popravite napajanje: [Podnapon i usporavanje](https://docs.uavmatrix.com/hr/troubleshooting/undervoltage-and-throttling/).
3. Na Pi-ju pokrenite `lsusb` da vidite modem i `mmcli -L` da vidite je li ga ModemManager pronašao. HiLink modem se ne prikazuje u `mmcli`; umjesto toga pojavljuje se kao mrežno sučelje u `ip addr`.

Modem se sam pojavi na stranici kad se otkrije.

## Provjera 2: Odaberite ispravnu vrstu modema

Postoje dvije vrste USB modema, a **Vrsta modema** mora odgovarati vašem.

|  | **HiLink** | **Tradicionalni (PPP)** |
| --- | --- | --- |
| Kako ga Linux vidi | Mrežni adapter (modem je mali usmjerivač) | Modem kojim upravlja ModemManager |
| Tko se spaja | Sam modem, automatski | UAVcast-Pro, gumbima **Spoji** i **Odspoji** |
| Primjer Huawei | E3372**h** | E3372**s** |

Ako za HiLink modem odaberete **Tradicionalni (PPP)**, zapis kaže *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Promijenite **Vrsta modema** i greška nestaje.

## Provjera 3: APN, PIN i SIM

Za modem **Tradicionalni (PPP)**:

1. Najprije ostavite polje **Naziv pristupne točke (neobavezno)** prazno. UAVcast-Pro tada isproba zadani APN vaše mreže i poznate APN-ove za SIM te zapamti onaj koji radi (u zapisu *Found a working … it will be used from now on*).
2. Ako to ne uspije, unesite APN koji vam operater daje za mobilne podatke. Neki operateri traže i **Korisničko ime (neobavezno)** i **Lozinku (neobavezno)**.
3. Ako SIM ima PIN, unesite ga u **PIN (neobavezno)** ili isključite PIN tako da SIM stavite u telefon. **Potrebno otključavanje** pod **Informacije o modemu** pokazuje je li SIM zaključan.
4. Stavite SIM u telefon i provjerite radi li mobilni internet i ima li paket još podataka.

Za HiLink modem APN se postavlja na vlastitoj web stranici modema, obično na `http://192.168.8.1`. Otvorite je s uređaja Raspberry Pi ili modem priključite na prijenosno računalo.

> **UAVcast-Pro stalno pokušava**
>
> Tradicionalni modem spaja se pri pokretanju i sam se ponovno spaja nakon gubitka signala. Ako se modem spoji, ali ne dobije adresu, UAVcast-Pro ga prebacuje u način sirovog IP-a (raw-IP) i pokušava ponovno. Pričekajte minutu nakon pokretanja prije nego što mijenjate postavke.

## Provjera 4: Postavite modem kao zadanu rutu

Ako je Pi i na Wi-Fi-ju ili Ethernetu, promet ide sučeljem s prioritetom, ne nužno modemom.

1. Idite na **Mreže**.
2. Pod **Prioritet mreže** odaberite **Prioritet modema (vanjski način)** prije leta. **Prioritet WiFi-ja (unutarnji način)** štedi mobilne podatke kod kuće, ali sve šalje preko Wi-Fi-ja.
3. U **Mrežna sučelja** provjerite je li sučelje modema označeno kao **Zadano** i pokazuje li **Zadani pristupnik** *via* sučelje modema.

![Stranica Mreže s prioritetom mreže postavljenim na Automatski (zadano sustava) i tablicom sučelja u kojoj je wlan0 zadani](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Stranica Mreže s aktivnim Automatski (zadano sustava) i Wi-Fi (wlan0) kao zadanom rutom. Ovdje odaberite Prioritet modema (vanjski način) za promet preko modema.*

Na uređaju Raspberry Pi provjerite vezu samo preko modema:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Tradicionalni modem (naziv sučelja može se razlikovati)
ip route                     # prvi redak "default via" je ruta koja se koristi
```

## Provjera 5: Problemi samo na terenu

- **Roaming**: SIM koji se koristi u inozemstvu može zahtijevati da operater omogući roaming. Provjerite u telefonu s istim SIM-om.
- **Pokrivenost mobilne mreže**: pogledajte **Kvaliteta signala** i **Tehnologija**. Neke IoT SIM kartice rade samo na određenim frekvencijama ili tehnologijama.
- **Sukob podmreža**: HiLink modemi dodjeljuju `192.168.8.x`. Ako vaša kućna ili uredska mreža također koristi `192.168.8.0/24`, usmjeravanje se kvari. Promijenite LAN ili podmrežu modema.

## Još uvijek nema interneta?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **Upravitelj modema**, dodajte ispis naredbi `mmcli -m 0` i `ip route` te ih pošaljite na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s modelom modema i operaterom.

Povezano: [Mobilni modem](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/) · [Mreže](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/
