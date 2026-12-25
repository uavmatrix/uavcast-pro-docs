# Mobilni modem (4G/LTE)

> Spojite HiLink ili tradicionalni 4G/LTE USB modem na UAVcast-Pro uz automatsko otkrivanje APN-a, PIN SIM kartice, automatsko ponovno spajanje i podatke o signalu modema za letenje preko mobilne mreže.

4G/LTE modem daje dronu pristup internetu svugdje gdje ima mobilne pokrivenosti, pa telemetrija i video stižu do zemaljske stanice daleko izvan dosega Wi-Fi-ja. UAVcast-Pro podržava **HiLink** modeme, koji se spajaju sami, i **Tradicionalni (PPP)** modeme, koje UAVcast-Pro spaja preko ModemManagera. Kod tradicionalnih modema sam pronalazi APN, spaja se pri pokretanju i ponovno se spaja nakon prekida veze. Otvorite **Modem** u bočnoj traci.

![Stranica Modem s odabranim tipom Tradicionalni (PPP), APN-om na Automatski i panelom Modem nije spojen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stranica Modem s odabranim tipom Tradicionalni (PPP) i APN-om na Automatski, prije nego što je modem priključen.*

## Koji je tip mog modema?

|  | HiLink | Tradicionalni (PPP) |
| --- | --- | --- |
| Kako se prikazuje | Mrežna kartica (`usb0` ili `eth1`). Modem ima vlastiti usmjerivač i web stranicu, često na `192.168.8.1`. | Modemski uređaj kojim upravlja ModemManager. Veza se obično pojavljuje kao `ppp0` ili `wwan0`. |
| Tko se spaja | Sam modem. | UAVcast-Pro, preko ModemManagera i NetworkManagera. |
| Postavke u UAVcast-Pro | Nema. Ako je potrebno, APN postavite na web stranici samog modema. | APN (neobavezno), korisničko ime, lozinka, PIN. |
| Primjeri | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Niste sigurni? Priključite modem i na dronu pokrenite `mmcli -L`. Ako ga ModemManager navede, odaberite **Tradicionalni (PPP)**. Ako ne, a u **Mreže** se pojavi novo mrežno sučelje, riječ je o HiLink modemu.

## Postavljanje tradicionalnog modema

1. Umetnite podatkovnu SIM karticu i priključite modem na pomoćno računalo.
2. Idite na **Modem**. Postavite **Omogući modem** na **Da**, a **Vrsta modema** na **Tradicionalni (PPP)**.
3. Ostavite **Naziv pristupne točke (neobavezno)** praznim. UAVcast-Pro ga sam otkriva.
4. Unesite **PIN (neobavezno)** ako SIM kartica traži PIN.
5. Pričekajte 30 do 90 sekundi. Kad se spoji, **Informacije o modemu** prikazuju operatera, tehnologiju i **IPv4 podatke**.

Priključen modem spaja se automatski. Ako odaberete **Odspoji**, ostaje odspojen dok ga ponovno ne spojite, i nakon ponovnog pokretanja.

### Kako radi automatski APN

Kad je polje APN prazno, UAVcast-Pro isprobava ovim redom:

1. APN koji je prošli put radio s operaterom ove SIM kartice,
2. zadani APN mreže (prazan APN),
3. APN s kojim se modem prijavio na LTE,
4. internetske APN-ove operatera iz baze davatelja mobilnog širokopojasnog pristupa.

Prvi APN koji dobije internetsku adresu sprema se za tog operatera. Stavite li novu SIM karticu drugog operatera, otkrivanje kreće ispočetka. Ako vaš operater traži posebni APN (privatni APN, M2M ili korporativne SIM kartice), upišite ga. Ako sami postavite APN, isprobava se samo taj.

## Postavljanje HiLink modema

1. Priključite modem. Pričekajte da LED pokazuje stalnu vezu.
2. Na **Modem** postavite **Omogući modem** na **Da**, a **Vrsta modema** na **HiLink**.
3. Provjerite **Informacije o HiLink modemu**: trebali biste vidjeti **Sučelje** i **IP adresu**.

HiLink modemi se spajaju, biraju mrežu i ponovno se spajaju sami, pa nema gumba za spajanje. APN, PIN ili način rada mreže mijenjajte na web stranici samog modema (otvorite je s mreže drona, često na `http://192.168.8.1`).

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Omogući modem** | **Da** | **Da**, **Ne** |  |
| **Vrsta modema** | **Tradicionalni (PPP)** | **HiLink**, **Tradicionalni (PPP)** |  |
| **Naziv pristupne točke (neobavezno)** | prazno (**Automatski**) | APN vašeg operatera | Samo tradicionalni modem. |
| **Korisničko ime (neobavezno)** / **Lozinka (neobavezno)** | prazno |  | Samo tradicionalni modem. Većina operatera ne traži nijedno. |
| **PIN (neobavezno)** | prazno | PIN SIM kartice | Samo tradicionalni modem. Ostavite prazno ako SIM kartica nema PIN. |

## Podaci o modemu

Za tradicionalne modeme **Informacije o modemu** prikazuju **Kvaliteta signala**, **Tehnologiju** (LTE, UMTS …), **Potrebno otključavanje**, **Stanje**, **Proizvođača**, **IMEI**, mrežu (**Operater**, **Kod**, **Registracija**), **IPv4 podatke** (**IP adresa**, **Pristupnik**, **DNS**, **MTU**) i **Svojstva veze** (**APN**, **Vrsta IP-a**, **Roaming**).

Redak **Mobilna mreža** na nadzornoj ploči prikazuje isti sažetak signala.

## Prije letenja preko mobilne mreže

- Na stranici [Mreže](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/networks/) odaberite **Prioritet modema (vanjski način)** da promet ostane na modemu i kad je Wi-Fi pri polijetanju još u dosegu.
- Koristite [VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/): mobilni operateri ne daju dronu adresu do koje zemaljska stanica može doći.
- Uključite GCS failsafe na kontroleru leta.
- Provjerite signal na visini: mobilna pokrivenost planirana je za tlo, a signal se mijenja dok se penjete.

## Rješavanje problema

| Simptom | Provjerite |
| --- | --- |
| *Modem nije spojen* | Modem nije otkriven. Provjerite USB vezu i LED napajanja modema. Ako se Pi resetira kad se modem spoji, koristite napajano USB čvorište. |
| **Potrebno otključavanje** prikazuje *zaključano* | Unesite PIN SIM kartice ili ga isključite na telefonu. |
| Registriran, ali nema IP adrese | Pogrešan APN. Upišite APN operatera umjesto automatskog. |
| Spoji se, pa se prekine pod opterećenjem | Obično napajanje. Provjerite redak **Napajanje** na nadzornoj ploči. |

**Zapisi radnji** prikazuju svaki pokušaj APN-a i razlog neuspjeha. Za više pomoći pogledajte [Modem spojen, ali nema interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/
