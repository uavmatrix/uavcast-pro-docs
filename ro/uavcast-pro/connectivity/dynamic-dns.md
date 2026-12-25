# DNS dinamic

> Mențineți un nume de gazdă îndreptat spre IP-ul public, care se schimbă, al dronei, cu DNS dinamic din UAVcast-Pro (No-IP, DynDNS, DuckDNS sau un URL generic), și aflați când este mai potrivit un VPN.

DNS-ul dinamic păstrează un nume de gazdă, cum ar fi `mydrone.ddns.net`, îndreptat spre adresa IP publică curentă a dronei. UAVcast-Pro verifică IP-ul public la fiecare 5 minute și actualizează furnizorul DNS când se schimbă. Deschideți **DNS dinamic** din bara laterală.

> **Majoritatea legăturilor mobile au nevoie de un VPN**
>
> DNS-ul dinamic ajută doar dacă IP-ul public al dronei poate primi conexiuni de intrare. Majoritatea operatorilor mobili pun cartelele SIM în spatele unui NAT de tip carrier-grade, așa că IP-ul public aparține operatorului, nu dronei. Folosiți un [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/), în afară de cazul în care SIM-ul dvs. are o adresă IP publică (adesea numită „statică” sau „M2M”).

DNS-ul dinamic nu schimbă unde trimite UAVcast-Pro telemetria și video-ul: acestea merg mereu la adresele IP din [Stațiile la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/). Este pentru a ajunge din exterior la interfața web a dronei sau la SSH.

## Configurarea

1. Creați un nume de gazdă la furnizorul DNS (No-IP, DynDNS sau DuckDNS).
2. În UAVcast-Pro, mergeți la **DNS dinamic**. Setați **Activezi DNS dinamic?** pe **Da**.
3. Alegeți **Sistem DNS**.
4. Introduceți numele de utilizator al contului (câmpul este etichetat **Configurare DNS dinamic**), **Parolă** și numele de gazdă în **Alias**. Pentru DuckDNS, puneți tokenul în câmpul pentru nume de utilizator și orice în **Parolă** (formularul o cere, dar DuckDNS o ignoră). Câmpurile se salvează când părăsiți câmpul.
5. Selectați **Conectează** pentru a porni actualizatorul. Acesta trimite imediat IP-ul curent și apoi verifică la fiecare 5 minute. **Deconectează** oprește actualizatorul.

![Managerul DNS dinamic cu Activezi DNS dinamic? pe Nu, câmpurile goale pentru nume de utilizator, parolă și alias, și Sistem DNS noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Managerul DNS dinamic înainte de a fi activat.*

## Referința setărilor

| Setare | Implicit | Valori | Note |
| --- | --- | --- | --- |
| **Activezi DNS dinamic?** | **Nu** | **Da**, **Nu** |  |
| **Sistem DNS** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **generic** |  |
| **URL DNS** | gol | URL de actualizare | Doar pentru **generic**. URL-ul de actualizare compatibil DynDNS al furnizorului. |
| **Configurare DNS dinamic** (nume de utilizator) | gol |  | Numele de utilizator al contului DNS sau tokenul pentru DuckDNS. Interfața etichetează acest câmp într-un mod ciudat; el este numele de utilizator. |
| **Parolă** | gol |  | Parola contului DNS. Este cerută de formular; este ignorată pentru DuckDNS. |
| **Alias** | gol | nume de gazdă | Numele de gazdă de actualizat, de exemplu `mydrone.ddns.net`. |
| Interval de actualizare | 5 minute | fix |  |

Rândul **DNS dinamic** din [Panoul de control](https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/) arată dacă actualizatorul rulează. **Jurnalele de acțiuni** arată fiecare actualizare și răspunsul furnizorului.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/dynamic-dns/
