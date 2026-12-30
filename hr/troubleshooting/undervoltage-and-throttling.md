# Podnapon i usporavanje

> UAVcast-Pro upozorava na Prenizak napon ili Usporeno? Dimenzionirajte napajanje za Pi, modem i kameru, popravite tanke kabele i hlađenje te zaustavite resetiranja.

Redak **Napajanje** na nadzornoj ploči prikazuje upozorenje, modem ispada, veza s kontrolerom leta se resetira ili se Pi ponovno pokrene u letu. Na dronu preslabo dimenzionirano napajanje uzrokuje više čudnih kvarova nego bilo koja softverska postavka.

![Kartica statusa na nadzornoj ploči s retkom Napajanje pod Sustav, koji glasi Stabilno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Nadzorna ploča → kartica statusa. Redak Napajanje nalazi se pod Sustav; ovdje glasi Stabilno. Upozorenja zamjenjuju taj tekst, kako je navedeno niže.*

| Redak Napajanje | Značenje |
| --- | --- |
| **Stabilno** | Nema podnapona ni usporavanja od pokretanja |
| **Prenizak napon - upotrijebite jače napajanje** | Napon napajanja niži je od onoga što Pi trenutno treba |
| **Napon je pao od pokretanja** | Dogodilo se ranije, na primjer kad se modem spojio ili su se motori zavrtjeli |
| **Usporeno (toplina ili napajanje)** | CPU radi sporije kako bi se zaštitio od topline ili niskog napona |

Očitanja dolaze iz firmvera Raspberry Pi uređaja, pa su dostupna samo na uređaju Raspberry Pi.

## Provjera 1: Dimenzionirajte napajanje za sve što je na njemu

Pi napaja modem i USB kameru preko svojih USB priključaka. 4G modem povlači vršnu struju kad se spaja i kad je signal slab.

1. Koristite 5 V BEC ili regulator s nazivnom snagom znatno većom od ukupne struje Pi-ja, modema, kamere i svega ostalog na istoj grani. Službene specifikacije napajanja uređaja Raspberry Pi navode što svaki model treba.
2. Nikad ne napajajte Pi preko TELEM ili USB porta kontrolera leta.
3. Ako modem povlači više nego što Pi može proslijediti, napajajte modem izravno iz regulatora, preko USB huba s napajanjem ili USB kabela sa zasebnim napajanjem.

## Provjera 2: Kabeli i konektori

Tanki ili dugi kabeli gube napon pod opterećenjem. Koristite kratke, debele vodove za napajanje i dobar USB kabel za modem. Kabel koji je dobar za punjač telefona može i dalje uzrokovati podnapon pri vršnoj struji.

## Provjera 3: Toplina

**Temperatura** pod **Informacije o sustavu** prikazuje temperaturu CPU-a. Pi koji kodira video u zatvorenom okviru letjelice na suncu se pregrijava. Dodajte hladnjak ili mali ventilator i omogućite strujanje zraka u kućištu. Pi 5 treba aktivno hlađenje za kontinuirano kodiranje.

## Provjera 4: Provjerite nakon popravka

**Napon je pao od pokretanja** ostaje do sljedećeg pokretanja. Ponovno pokrenite, na radnoj klupi izvedite tipičnu misiju (modem spojen, kamera šalje tok) i potvrdite da redak ostaje **Stabilno**.

## Još uvijek vidite upozorenja?

Preuzimanje zapisa uključuje događaje napajanja i USB-a iz kernela u `diagnostics.txt`. [Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s fotografijom svog ožičenja napajanja.

Povezano: [Hardverski zahtjevi](https://docs.uavmatrix.com/hr/get-started/hardware-requirements/) · [Nadzorna ploča](https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/undervoltage-and-throttling/
