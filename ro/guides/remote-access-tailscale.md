# Acces la distanță cu Tailscale

> Ajungeți la drona dumneavoastră prin LTE cu Tailscale și UAVcast-Pro, fără redirecționare de porturi: vă conectați cu URL sau cheie de autentificare, adăugați laptopul ca GCS și opriți expirarea cheii.

Tailscale este un VPN bazat pe WireGuard. Dacă echipa dumneavoastră îl folosește deja, este cea mai rapidă cale de a ajunge la o dronă prin 4G: drona și laptopul intră în același tailnet și comunică între ele pe adresele lor `100.x.y.z`.

Nu aveți un tailnet? VPN-ul Fleet Manager, inclus în licența dumneavoastră, face același lucru fără cont Tailscale: vezi [Zbor dincolo de linia vizuală prin 4G](https://docs.uavmatrix.com/ro/guides/bvlos-4g/) și [Configurarea unei flote](https://docs.uavmatrix.com/ro/guides/fleet-onboarding/).

**Aveți nevoie de:** UAVcast-Pro cu internet pe dronă (Wi-Fi sau modem), un cont Tailscale și clientul Tailscale pe laptop.

## 1. Autentificarea dronei în Tailscale

1. În UAVcast-Pro, deschideți **Rețea privată virtuală**.

2. Setați **Activează VPN** pe **Da** și **Servicii** pe **Tailscale**.

3. Alegeți cum vă autentificați:

   - **Autentificare web**: apăsați **Generează URL de conectare**, apoi **Autentifică acest dispozitiv** și conectați-vă cu contul Tailscale în pagina care se deschide.
   - **Cheie de autentificare**: creați o cheie de autentificare în consola de administrare Tailscale, lipiți-o în câmpul **Cheie de autentificare**, setați opțional **Nume gazdă (opțional)** și apăsați **Conectează cu cheia de autentificare**. Folosiți-o când configurați drone pentru altcineva sau mai multe deodată.

4. Așteptați **Conectat**. Notați **Adresă IPv4** (100.x.y.z).

![Pagina Rețea privată virtuală, cu Activează VPN pe Da, Servicii pe Tailscale, filele Fleet Manager, Autentificare web și Cheie de autentificare, iar Informații VPN afișează Neconectat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Rețea privată virtuală cu Servicii setat pe Tailscale, înainte ca drona să fie autentificată (Neconectat). După autentificare, Informații VPN arată detaliile conexiunii.*

> **Dezactivați expirarea cheii pentru drone**
>
> Cheile dispozitivelor Tailscale expiră, iar o dronă cu cheia expirată iese din tailnet până când cineva o autentifică din nou. Câmpul **Expiră** arată când. În consola de administrare Tailscale, dezactivați expirarea cheii pentru dronele pe care le livrați.

## 2. Puneți laptopul în același tailnet

Instalați Tailscale pe laptop și conectați-vă cu același cont sau același tailnet. Rulați `tailscale status`: drona trebuie să fie în listă. Apoi:

```bash
ping <drone tailscale ip>
```

Deschideți interfața web a dronei la `http://<drone tailscale ip>/`.

## 3. Trimiterea telemetriei și a video-ului către laptop

1. În UAVcast-Pro, mergeți la **Stații la sol** și apăsați **Adaugă destinație**.
2. La **IP sau gazdă de destinație**, introduceți adresa IPv4 Tailscale a **laptopului** (rulați `tailscale ip -4` pe laptop).
3. Activați **Activează telemetria** și **Activează video-ul**.
4. Permiteți UDP 14550 și 5600 de intrare în firewall-ul laptopului. Windows tratează adesea adaptorul Tailscale ca pe o rețea publică.

Deschideți QGroundControl sau Mission Planner. Telemetria ajunge pe UDP 14550, iar video-ul pe UDP 5600.

## 4. Verificarea calității conexiunii

Câmpul **Releu** de pe pagina **Rețea privată virtuală** arată dacă traficul trece printr-un releu Tailscale. O cale prin releu funcționează, dar adaugă întârziere. Unii operatori mobili nu permit conexiuni directe, așa că testați cu operatorul mobil cu care zburați.

## Depanare

- Nu puteți face ping la dronă: [VPN conectat, dar nu se poate ajunge la dronă](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/)
- Ping-ul funcționează, dar nu există telemetrie: [Nu există telemetrie în stația la sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/)
- Dacă drona este asociată mai târziu cu Fleet Manager și alegeți **Înlocuiește VPN-ul existent cu rețeaua Fleet Manager**, drona iese din tailnet-ul dumneavoastră și intră în rețeaua organizației.

Source: https://docs.uavmatrix.com/ro/guides/remote-access-tailscale/
