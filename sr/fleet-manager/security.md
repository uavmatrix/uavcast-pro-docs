# Bezbednost i privatnost

> Kako Fleet Manager štiti dronove sertifikatima za TLS po dronu, primenjuje uloge po organizaciji i čuva podatke.

Ova stranica je za one koji moraju da odobre Fleet Manager: oficire za bezbednost, IT i menadžere operacija.

## Veza drona

- **Klijentski sertifikati po dronu.** Pri uparivanju Fleet Manager dodeljuje svakom dronu sopstveni TLS klijentski sertifikat. Dron ga koristi za povezivanje na MQTT broker Fleet Managera na portu **8883**, koji je jedini javni ulaz brokera. Nema zajedničke lozinke.
- **Svaki dron može da koristi samo svoje teme.** Identitet sertifikata je ID uređaja drona, a broker dozvoljava dronu da objavljuje i pretplaćuje se samo na sopstvene teme. Jedan kompromitovani dron ne može da čita niti da komanduje drugim.
- **Samo odlazno.** Dronovi se povezuju ka Fleet Manageru. Ne otvarate dolazne portove na dronu ili njegovoj mreži.
- **Kratak prozor za uparivanje.** Kodovi za uparivanje su 8 slučajnih cifara, važe 5 minuta i koriste se jednom. Provere koda su ograničene (10 provera i 5 pokušaja uparivanja po korisniku u minuti). Sertifikat drona se predaje samo dok se dron prvi put ne poveže, i najkasnije 15 minuta posle isteka koda.
- **Nadogradnje sertifikata.** Kada Fleet Manager zaoštri šemu sertifikata, stariji dronovi se označavaju **Potrebno ponovno uparivanje**, umesto da se tiho smatraju pouzdanim.

## Pristup dronovima sa zemaljske stanice

- Fleet Manager više ne vodi sopstveni VPN. Zemaljska stanica dolazi do drona preko direktne veze drona ili preko sopstvenog VPN-a drona. Pogledajte [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).
- Direktnu vezu odobravate za svaki dron posebno, na samom dronu u UAVcast-Pro, pa zemaljska stanica jedne organizacije nikada ne dolazi do drona druge organizacije.

## Kontrola pristupa

- Prijava ide preko vašeg UAVmatrix naloga. Fleet Manager ne čuva lozinke.
- Tri uloge po organizaciji (vlasnik, administrator, posmatrač), primenjene na serveru za svaku radnju. Pogledajte [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/).
- SSH terminal i daljinski pristup programu UAVcast-Pro ograničeni su na vlasnike i administratore.
- Pozivnice su šifrovane, mogu da se iskoriste jednom i ističu posle 7 dana.
- UAVmatrix može da suspenduje naloge ili organizacije koji krše uslove. Suspendovani korisnici vide **Nalog je suspendovan** ili **Organizacija je suspendovana**, sa razlogom i kontaktom podrške.

## Podaci koje Fleet Manager čuva

| Podaci | Čuvaju se |
| --- | --- |
| Telemetrija (pozicija, visina, brzina, pravac, baterija, režim, stanje armovanja, GPS, status servisa), jednom u sekundi | Prema podešavanju čuvanja organizacije: od 7 dana do 1 godine (podrazumevano 1 godina). Sažima se posle 7 dana. Briše se kada se dron ukloni. |
| Sačuvani nazivi letova i vremenski opsezi | Dok se ne obrišu, ili dok se dron ne ukloni |
| Komande poslate dronovima, sa onim ko ih je poslao | Dok se dron ne ukloni |
| Dnevnik aktivnosti (ko je uparivao, uklanjao, pozivao, menjao uloge) | Čuva se kada se dronovi ili članovi uklone |
| Misije | Dok se ne obrišu, ili dok se organizacija ne obriše |
| Tiketi podrške i njihovi snimci ekrana | Čuvaju se za podršku |

Fleet Manager ne čuva video. Video i MAVLink ka zemaljskim stanicama idu direktno između vaših uređaja, preko direktne veze drona ili vašeg sopstvenog VPN-a, a Fleet Manager ih ne snima.

Terminal i daljinski proksi za UAVcast-Pro prolaze kroz šifrovanu vezu između aplikacije Fleet Manager i drona; njihov sadržaj se ne čuva.

## Treće strane

- **Mape:** pločice karte dolaze od Esri-ja; sloj vazdušnog prostora od OpenAIP-a preko aplikacije Fleet Manager.
- **FleetBot:** poruke iz ćaskanja šalju se Anthropic-ovom modelu Claude da bi se generisali odgovori. Ništa drugo iz vaše organizacije se ne šalje. Pogledajte [Podrška i FleetBot](https://docs.uavmatrix.com/sr/fleet-manager/support/#ask-fleetbot).
- **Analitika proizvoda i izveštaji o greškama:** Fleet Manager koristi PostHog za analitiku korišćenja, na primer za to koje stranice se otvaraju i koja dugmad se koriste, i da prijavljuje greške aplikacije.

Source: https://docs.uavmatrix.com/sr/fleet-manager/security/
