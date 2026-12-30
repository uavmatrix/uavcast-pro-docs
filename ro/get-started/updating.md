# Actualizarea UAVcast-Pro

> Actualizați UAVcast-Pro din interfața web sau din linia de comandă, instalați o versiune mai veche și aflați ce se păstrează: setările, portul serverului și înregistrările.

Actualizați UAVcast-Pro din **Aplicație → Actualizează aplicația** în interfața web sau rulând din nou programul de instalare prin SSH. Ambele variante păstrează setările, utilizatorii, licența și înregistrările. Drona trebuie să aibă acces la internet, iar trebuie să reporniți când actualizarea se termină.

> **Nu actualizați înainte de un zbor**
>
> O actualizare oprește toate serviciile UAVcast-Pro, inclusiv telemetria și video-ul, și are nevoie de o repornire. Actualizați la sol, cu aeronava dezarmată.

## Actualizați din interfața web

1. Mergeți la **Aplicație**. Cardul **Actualizează aplicația** arată **Versiunea actuală** și **Ultima versiune**. Un banner verde *Versiune nouă … disponibilă* apare când există o versiune mai nouă.
2. Lăsați **Selectează versiunea de actualizat** pe ultima versiune sau alegeți alta.
3. Selectați **Actualizează la …** (sau **Actualizează acum**). **Progres** arată pașii de descărcare și instalare. Durează câteva minute, mai mult pe un Pi Zero 2 W sau Pi 3.
4. Când apare bannerul **Repornire în așteptare**, selectați **Repornește acum**. Dispozitivul se repornește.
5. Deschideți din nou interfața web și verificați **Versiunea actuală**.

![Cardul Actualizează aplicația cu versiunea actuală și ultima versiune, bannerul cu versiune nouă disponibilă și butonul de actualizare](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Aplicație → Actualizează aplicația, cu o versiune mai nouă disponibilă.*

## Actualizați din linia de comandă

Rulați din nou programul de instalare. Acesta înlocuiește fișierele programului și păstrează baza de date:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Ca să instalați o anumită versiune, listați versiunile (nu este nevoie de root), apoi instalați una cu `-b`:

```bash
# Listează versiunile disponibile pentru acest dispozitiv
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instalează o versiune anume
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Reveniți la o versiune mai veche

Alegeți versiunea mai veche în **Selectează versiunea de actualizat** și actualizați ca de obicei, sau folosiți `-b` din linia de comandă. Setările făcute într-o versiune mai nouă pot să nu existe în cea mai veche.

## Ce păstrează și ce înlocuiește o actualizare

| Păstrat | Înlocuit |
| --- | --- |
| Baza de date cu setările (`/opt/uavcast-pro/uavcast.db`): stații la sol, cameră, modem, VPN, utilizatori, licență | Fișierele programului din `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Înregistrările și jurnalele de telemetrie | Fișierele serviciilor systemd |
| Apartenența la ZeroTier și Tailscale | Pachetele de sistem de care depinde UAVcast-Pro (actualizate de apt) |

Din UAVcast-Pro 6.5.3, un **Port server** personalizat setat pe pagina Aplicație se păstrează la actualizare. Versiunile mai vechi îl resetau la 80: după o actualizare de la una dintre ele, deschideți interfața web pe portul 80 și salvați din nou portul.

## Vedeți ce s-a schimbat

Fiecare versiune apare cu modificările sale în [noutăți](https://docs.uavmatrix.com/ro/reference/changelog/). Citiți-le înainte de a actualiza o dronă care zboară operațional.

Source: https://docs.uavmatrix.com/ro/get-started/updating/
