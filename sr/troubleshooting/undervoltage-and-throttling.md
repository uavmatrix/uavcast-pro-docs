# Nizak napon i usporavanje

> UAVcast-Pro prikazuje Napon je prenizak ili Usporeno? Dimenzionišite napajanje za Pi, modem i kameru, popravite tanke kablove i hlađenje i zaustavite restartovanja.

Red **Napajanje** na kontrolnoj tabli prikazuje upozorenje, modem ispada, veza sa kontrolerom leta se resetuje, ili se Pi ponovo pokrene u letu. Na dronu premalo napajanje izaziva više čudnih grešaka nego bilo koje softversko podešavanje.

![Kartica stanja na kontrolnoj tabli sa redom Napajanje pod Sistem, sa oznakom Stabilno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Kontrolna tabla → kartica stanja. Red Napajanje je pod Sistem; ovde piše Stabilno. Upozorenja zamenjuju taj tekst, kao što je navedeno ispod.*

| Red Napajanje | Značenje |
| --- | --- |
| **Stabilno** | Nema pada napona ni ograničenja od pokretanja |
| **Napon je prenizak - koristite jače napajanje** | Napon napajanja je trenutno ispod onoga što Pi treba |
| **Napon je pao od pokretanja** | Desilo se ranije, na primer kad se modem povezao ili kad su se motori zavrteli |
| **Usporeno (zbog toplote ili napajanja)** | Procesor radi sporije da bi se zaštitio od toplote ili niskog napona |

Podaci dolaze iz firmvera Raspberry Pi-ja, pa su dostupni samo na Raspberry Pi-ju.

## Provera 1: Dimenzionišite napajanje za sve što je na njemu

Pi napaja modem i USB kameru preko svojih USB portova. 4G modem troši najveću struju kad se povezuje i kad je signal slab.

1. Koristite 5 V BEC ili regulator čiji je kapacitet znatno veći od ukupne struje Pi-ja, modema, kamere i svega ostalog na istoj liniji. Zvanične specifikacije napajanja za Raspberry Pi navode šta svaki model traži.
2. Nikad ne napajajte Pi preko TELEM ili USB porta kontrolera leta.
3. Ako modem troši više nego što Pi može da propusti, napajajte modem direktno iz regulatora, preko USB huba sa napajanjem ili USB kabla sa posebnim napajanjem.

## Provera 2: Kablovi i konektori

Tanki ili dugi kablovi gube napon pod opterećenjem. Koristite kratke, debele kablove za napajanje i dobar USB kabl za modem. Kabl koji je u redu za punjač telefona ipak može da izazove nizak napon pri najvećoj struji.

## Provera 3: Toplota

**Temperatura** pod **Informacije o sistemu** prikazuje temperaturu procesora. Pi koji enkodira video u zatvorenom trupu drona na suncu se zagreva. Dodajte hladnjak ili mali ventilator i obezbedite protok vazduha u kućištu. Pi 5 za stalno enkodiranje treba aktivno hlađenje.

## Provera 4: Proverite posle popravke

**Napon je pao od pokretanja** ostaje dok se uređaj ne pokrene ponovo. Ponovo pokrenite uređaj, pustite tipičnu misiju na radnom stolu (modem povezan, kamera šalje) i proverite da red ostane **Stabilno**.

## Još uvek vidite upozorenja?

Preuzimanje zapisa sadrži događaje napajanja i USB-a iz kernela u fajlu `diagnostics.txt`. [Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** uz fotografiju ožičenja napajanja.

Srodno: [Zahtevi za hardver](https://docs.uavmatrix.com/sr/get-started/hardware-requirements/) · [Kontrolna tabla](https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/undervoltage-and-throttling/
