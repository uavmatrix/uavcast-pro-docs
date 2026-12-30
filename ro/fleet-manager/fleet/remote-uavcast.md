# Deschiderea UAVcast-Pro de la distanță

> Accesați setările UAVcast-Pro ale unei drone de oriunde, prin Fleet Manager: prin proxy-ul integrat al Fleet Manager, fără VPN și fără redirecționare de porturi.

Puteți modifica setările UAVcast-Pro ale unei drone (cameră, modem, stații la sol și altele) fără să fiți în aceeași rețea cu drona. Pe [pagina dronei](https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/), cardul **Aplicația UAVcast** are un buton **Open via Proxy**, care ajunge la dronă prin conexiunea criptată a Fleet Manager: funcționează pentru orice dronă online, fără VPN. Folosiți-l pentru modificări de configurare și administrare de bază.

Proxy-ul este pentru proprietari și administratori. Fleet Manager îl refuză observatorilor, cu mesajul **Acces interzis. Doar administratorii pot accesa UAVcast de la distanță.**

## Deschiderea prin proxy

1. Pe pagina dronei, selectați **Deschide prin proxy**.
2. Citiți dialogul **Acces UAVcast de la distanță prin proxy** și selectați **Continuă**.
3. UAVcast-Pro se deschide într-un tab nou, la pagina sa **Aplicație**. Conectați-vă cu utilizatorul UAVcast-Pro al dronei: proxy-ul nu transmite autentificarea dumneavoastră din Fleet Manager. (O dronă care nu are încă utilizatori UAVcast-Pro se deschide fără autentificare.)

![Dialogul Acces UAVcast de la distanță prin proxy, cu lista funcțiilor indisponibile](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialogul Acces UAVcast de la distanță prin proxy, cu funcțiile WebSocket indisponibile: telemetria în timp real, starea conexiunii MAVLink și harta de zbor.*

Proxy-ul transmite cererile obișnuite de pagini, nu conexiunile în timp real. **Funcțiile WebSocket nu sunt disponibile** înseamnă că următoarele nu funcționează prin el:

- telemetria în timp real și actualizările live
- starea conexiunii MAVLink
- harta de zbor

Fiecare cerere are 30 de secunde la dispoziție. Pe o legătură lentă, paginile mari pot expira cu mesajul **Cererea a expirat. Este posibil ca UAVcast să nu poată fi accesat.** Dacă drona este offline, veți vedea **Drona este offline. Interfața UAVcast nu este disponibilă.**

> **Atenție la setările de rețea prin proxy**
>
> Proxy-ul funcționează prin propria conexiune la internet a dronei. Dacă modificați modemul, prioritatea rețelei sau setările VPN și drona pierde accesul la internet, proxy-ul se pierde odată cu ea și veți avea nevoie de acces local ca să reparați situația.

Source: https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-uavcast/
