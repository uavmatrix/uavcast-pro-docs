# Modem 4G conectat, dar fără internet

> Modem LTE care arată semnal și operator, dar drona nu are internet? Verificați tipul modemului, APN-ul, PIN-ul cartelei SIM și datele, prioritatea rețelei și ruta implicită.

Pagina **Modem** arată semnal, un operator și poate o adresă IP, dar drona nu ajunge la internet: VPN-ul nu se conectează, licența nu poate fi verificată, iar video-ul și telemetria nu ajung la stația la sol prin LTE.

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Niciun modem conectat | Linux nu vede modemul sau nu are alimentare | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/#check-1) |
| Eroare care menționează un modem HiLink, sau niciun buton Conectează pentru un stick USB | Tip de modem greșit | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/#check-2) |
| Înregistrat în rețea, dar fără adresă IPv4 | APN greșit, PIN greșit sau cartela SIM nu are date | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/#check-3) |
| Modemul are adresă IP, dar internetul trece prin Wi-Fi | Prioritatea rețelei favorizează Wi-Fi | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/#check-4) |
| Funcționează acasă, nu în teren (sau invers) | Roaming, acoperire mobilă sau o rețea de acasă în subrețeaua modemului | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/#check-5) |

![Pagina Modem din UAVcast-Pro cu Tradițional (PPP) selectat și panoul Niciun modem conectat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Pagina Modem cu Tradițional (PPP) selectat și niciun modem conectat. Când un modem este conectat, cardul din dreapta arată calitatea semnalului, starea, operatorul și informațiile IPv4.*

## Verificarea 1: modemul este detectat?

Dacă pagina afișează **Niciun modem conectat**:

1. Verificați că becul de alimentare al modemului este aprins și că este bine fixat într-un port USB.
2. Un modem poate trage mai mult curent decât îi pot oferi porturile USB ale Raspberry Pi. Urmăriți rândul **Sursă de alimentare** din panou. Dacă scrie **Tensiune prea mică – folosește o sursă mai puternică**, rezolvați mai întâi alimentarea: [Subtensiune și limitarea procesorului](https://docs.uavmatrix.com/ro/troubleshooting/undervoltage-and-throttling/).
3. Pe Pi, rulați `lsusb` ca să vedeți modemul și `mmcli -L` ca să vedeți dacă ModemManager l-a găsit. Un modem HiLink nu apare în `mmcli`; apare ca interfață de rețea în `ip addr`.

Modemul apare singur pe pagină, de îndată ce este detectat.

## Verificarea 2: alegeți tipul corect de modem

Există două tipuri de modeme USB, iar **Tip modem** trebuie să corespundă cu al dumneavoastră.

|  | **HiLink** | **Tradițional (PPP)** |
| --- | --- | --- |
| Cum îl vede Linux | Un adaptor de rețea (modemul este un mic router) | Un modem gestionat de ModemManager |
| Cine se conectează | Modemul însuși, automat | UAVcast-Pro, cu butoanele **Conectează** și **Deconectează** |
| Exemplu Huawei | E3372**h** | E3372**s** |

Dacă alegeți **Tradițional (PPP)** pentru un modem HiLink, jurnalul spune *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Schimbați **Tip modem** și eroarea dispare.

## Verificarea 3: APN, PIN și cartela SIM

Pentru un modem **Tradițional (PPP)**:

1. Lăsați **Access Point Name (Optional)** gol mai întâi. UAVcast-Pro încearcă atunci APN-ul implicit al rețelei dumneavoastră și APN-urile cunoscute pentru cartela SIM și reține pe cel care funcționează (*Found a working … it will be used from now on* în jurnal).
2. Dacă nu reușește, introduceți APN-ul pe care vi-l oferă operatorul pentru datele mobile. Unii operatori cer și **Nume de utilizator (opțional)** și **Parolă (opțional)**.
3. Dacă cartela SIM are PIN, introduceți-l în **Cod PIN (opțional)**, sau dezactivați PIN-ul punând cartela într-un telefon. **Necesită deblocare**, de sub **Informații despre modem**, arată dacă SIM-ul este blocat.
4. Puneți cartela într-un telefon și verificați că datele mobile funcționează și că planul mai are date disponibile.

Pentru un modem **HiLink**, APN-ul se setează pe pagina web a modemului, de obicei la `http://192.168.8.1`. Deschideți-o de pe Pi, sau conectați modemul la un laptop.

> **UAVcast-Pro continuă încercările**
>
> Un modem Tradițional se conectează la pornire și se reconectează singur după pierderea semnalului. Dacă un modem se conectează fără să primească o adresă, UAVcast-Pro îl trece în modul IP brut și încearcă din nou. Așteptați un minut după pornire înainte de a schimba setările.

## Verificarea 4: faceți modemul ruta implicită

Dacă Pi-ul este conectat și la Wi-Fi sau Ethernet, traficul iese prin interfața cu prioritate, nu neapărat prin modem.

1. Mergeți la **Rețele**.
2. La **Prioritate rețea**, alegeți **Prioritate modem (mod exterior)** înainte de zbor. **Prioritate WiFi (mod interior)** economisește date mobile acasă, dar trimite tot prin Wi-Fi.
3. La **Interfețe de rețea**, verificați că interfața modemului este marcată **Implicit** și că **Gateway implicit** arată *via* interfața modemului.

![Pagina Rețele cu Prioritate rețea pe Auto (implicit de sistem) și tabelul interfețelor cu wlan0 ca implicit](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Pagina Rețele cu Auto (implicit de sistem) activ și Wi-Fi (wlan0) ca ruta implicită. Selectați Prioritate modem (mod exterior) aici pentru a trece pe modem.*

Testați de pe Pi doar prin modem:

```bash
ping -c 3 -I wwan0 1.1.1.1   # modem Tradițional (numele interfeței poate fi altul)
ip route                     # prima linie „default via” este ruta folosită
```

## Verificarea 5: probleme doar în teren

- **Roaming**: o cartelă SIM folosită în străinătate poate avea nevoie ca operatorul să activeze roamingul. Verificați într-un telefon cu aceeași cartelă.
- **Acoperire mobilă**: uitați-vă la **Calitatea semnalului** și **Tehnologie**. Unele cartele IoT funcționează doar pe anumite benzi sau tehnologii.
- **Conflict de subrețea**: modemele HiLink distribuie adrese `192.168.8.x`. Dacă rețeaua dumneavoastră de acasă sau de birou folosește și `192.168.8.0/24`, rutarea se strică. Schimbați rețeaua LAN sau subrețeaua modemului.

## Încă fără internet?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Manager modem** selectat, adăugați rezultatul comenzilor `mmcli -m 0` și `ip route` și trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, cu modelul modemului și operatorul.

Vezi și: [Modem mobil](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/) · [Rețele](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/
