# Mobilni modem (4G/LTE)

> Povežite HiLink ili tradicionalni 4G/LTE USB modem na UAVcast-Pro: automatsko otkrivanje APN-a, PIN za SIM, ponovno povezivanje i podaci o signalu za letenje preko mobilne mreže.

4G/LTE modem daje dronu pristup internetu gde god ima mobilnog signala, pa telemetrija i video stižu do zemaljske stanice mnogo dalje od dometa Wi-Fi-ja. UAVcast-Pro podržava **HiLink** modeme, koji se povezuju sami, i **Tradicionalni (PPP)** modeme, koje UAVcast-Pro povezuje preko ModemManager-a. Za tradicionalne modeme sam pronalazi APN, povezuje se pri pokretanju i ponovo se povezuje posle prekida. Otvorite **Modem** u bočnoj traci.

![Stranica Modem sa izabranim režimom Tradicionalni (PPP), APN-om na Automatski i panelom Nije povezan nijedan modem](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stranica Modem sa izabranim režimom Tradicionalni (PPP) i APN-om na Automatski, pre nego što je modem priključen.*

## Tip modema

|  | HiLink | Tradicionalni (PPP) |
| --- | --- | --- |
| Kako se prikazuje | Kao mrežna kartica (`usb0` ili `eth1`). Modem ima sopstveni ruter i veb-stranicu, često na `192.168.8.1`. | Kao uređaj za modem kojim upravlja ModemManager. Veza se obično pojavljuje kao `ppp0` ili `wwan0`. |
| Ko se povezuje | Sam modem. | UAVcast-Pro, preko ModemManager-a i NetworkManager-a. |
| Podešavanja u UAVcast-Pro | Nema. Ako treba, APN podesite na veb-stranici modema. | APN (neobavezno), korisničko ime, lozinka, PIN. |
| Primeri | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Niste sigurni? Priključite ga i na dronu pokrenite `mmcli -L`. Ako ga ModemManager prikaže na listi, izaberite **Tradicionalni (PPP)**. Ako ga ne prikaže, a se u **Mreže** pojavi novi mrežni interfejs, reč je o HiLink modemu.

## Podešavanje tradicionalnog modema

1. Umetnite SIM karticu za podatke i priključite modem na prateći računar.
2. Idite na **Modem**. Postavite **Uključi modem** na **Da**, a **Vrsta modema** na **Tradicionalni (PPP)**.
3. Ostavite **Naziv pristupne tačke (APN, neobavezno)** prazno. UAVcast-Pro ga sam otkriva.
4. Unesite **PIN kod (neobavezno)** ako vaša SIM kartica traži PIN.
5. Sačekajte 30 do 90 sekundi. Kada se poveže, **Podaci o modemu** prikazuju mobilnog operatera, tehnologiju i **Podatke o IPv4**.

Priključeni modem se povezuje sam. Ako izaberete **Prekini vezu**, ostaje isključen dok ga ručno ne povežete ponovo, i posle ponovnog pokretanja.

### Kako radi automatski APN

Dok je polje APN prazno, UAVcast-Pro proba ovim redom:

1. APN koji je poslednji put radio sa operaterom ove SIM kartice,
2. podrazumevani APN mreže (prazan APN),
3. APN na koji se modem prijavio na LTE,
4. internet APN-ove operatera iz baze podataka o provajderima mobilnog širokopojasnog interneta.

Prvi APN koji dobije internet adresu čuva se za tog operatera. Ako ubacite SIM karticu drugog operatera, APN se ponovo otkriva. Ako vaš operater traži poseban APN (privatni APN, za M2M ili korporativne SIM kartice), unesite ga ručno. Ako ste sami uneli APN, proba se samo taj.

## Podešavanje HiLink modema

1. Priključite modem. Sačekajte da LED lampica pokaže stabilnu vezu.
2. Na **Modem** postavite **Uključi modem** na **Da**, a **Vrsta modema** na **HiLink**.
3. Proverite **Podaci o HiLink modemu**: trebalo bi da vidite **Interfejs** i **IP adresu**.

HiLink modemi sami se povezuju, biraju mrežu i ponovo se povezuju, zato nema dugmadi za povezivanje. APN, PIN ili režim mreže menjajte na veb-stranici samog modema (otvorite je preko mreže drona, često na `http://192.168.8.1`).

## Referenca podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Uključi modem** | **Da** | **Da**, **Ne** |  |
| **Vrsta modema** | **Tradicionalni (PPP)** | **HiLink**, **Tradicionalni (PPP)** |  |
| **Naziv pristupne tačke (APN, neobavezno)** | prazno (**Automatski**) | APN vašeg operatera | Samo za tradicionalni modem. |
| **Korisničko ime (neobavezno)** / **Lozinka (neobavezno)** | prazno |  | Samo za tradicionalni modem. Većina operatera ne traži nijedno. |
| **PIN kod (neobavezno)** | prazno | PIN za SIM | Samo za tradicionalni modem. Ostavite prazno ako SIM nema PIN. |

## Podaci o modemu

Za tradicionalne modeme, **Podaci o modemu** prikazuju **Kvalitet signala**, **Tehnologiju** (LTE, UMTS …), **Potrebno otključavanje**, **Stanje**, **Proizvođača**, **IMEI**, mrežu (**Operater**, **Kod**, **Registracija**), **Podatke o IPv4** (**IP adresa**, **Mrežni prolaz**, **DNS**, **MTU**) i **Svojstva veze** (**APN**, **Vrsta IP-a**, **Roming**).

Red **Mobilna mreža** na kontrolnoj tabli prikazuje isti pregled signala.

## Pre letenja preko mobilne mreže

- Na [Mrežama](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/networks/) izaberite **Prioritet modema (režim na otvorenom)** da saobraćaj ostane na modemu kada je Wi-Fi još u dometu pri poletanju.
- Koristite [VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/): mobilni operateri ne daju dronu adresu do koje zemaljska stanica može da dođe.
- Uključite GCS failsafe na kontroleru leta.
- Proverite signal na visini: pokrivenost je planirana za tlo, a signal se menja dok se dron penje.

## Rešavanje problema

| Simptom | Šta proveriti |
| --- | --- |
| *Nije povezan nijedan modem* | Modem nije otkriven. Proverite USB vezu i LED lampicu za napajanje modema. Koristite USB čvorište sa sopstvenim napajanjem ako se Raspberry Pi resetuje kada se modem poveže. |
| **Potrebno otključavanje** pokazuje *zaključan* | Unesite PIN za SIM ili isključite PIN u telefonu. |
| Registrovan, ali bez IP adrese | Pogrešan APN. Ukucajte APN operatera umesto automatskog. |
| Poveže se, pa padne pod opterećenjem | Obično je u pitanju napajanje. Proverite red **Napajanje** na kontrolnoj tabli. |

**Zapisi akcija** prikazuju svaki pokušaj APN-a i razlog neuspeha. Za više pomoći pogledajte [Modem povezan, ali nema interneta](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/cellular-modem/
