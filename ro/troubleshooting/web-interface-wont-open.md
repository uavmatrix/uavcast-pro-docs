# Interfața web nu se deschide

> Nu puteți deschide UAVcast-Pro la adresa IP a dispozitivului după instalare? Găsiți adresa corectă, verificați serviciul uavcast-web, portul serverului și portul 80.

Instalatorul s-a terminat, dar `http://<device-ip>/` expiră, refuză conexiunea sau afișează pagina altui program.

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Timeout, sau pagina nu se încarcă niciodată | Adresă greșită sau computerul este pe altă rețea | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/#check-1) |
| Conexiune refuzată | Serviciul web nu rulează | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/#check-2) |
| Altă pagină web, de exemplu nginx sau Apache | Altceva folosește portul 80 | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/#check-3) |
| Funcționa înainte, s-a oprit după o modificare de setări | Portul serverului a fost schimbat | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/#check-4) |
| Se încarcă, dar fiecare pagină trece la Aplicație | Nicio licență activă încă | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/#check-5) |

## Verificarea 1: folosiți adresa corectă

Interfața web rulează implicit pe **portul 80**, deci adresa este doar `http://<device-ip>/`.

1. Găsiți adresa IP a dispozitivului. Instalatorul o afișează la final. Pe dispozitiv puteți rula și `hostname -I`.
2. Pe un Raspberry Pi cu numele de gazdă implicit, încercați `http://raspberrypi.local/`.
3. Folosiți `http://`, nu `https://`. Interfața web nu servește HTTPS.
4. Asigurați-vă că laptopul este în aceeași rețea cu dispozitivul sau în același VPN. Prin 4G trebuie să folosiți adresa VPN a dronei.

## Verificarea 2: serviciul web rulează?

Pe dispozitiv, rulați:

```bash
sudo systemctl status uavcast-web
```

Ar trebui să spună **active (running)**. Dacă nu, porniți-l și citiți motivul opririi:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Interfața web are nevoie și de serviciile de fundal. Verificați-le în același fel: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` și `redis-server`. Lista completă este în [Servicii și fișiere](https://docs.uavmatrix.com/ro/reference/services-and-files/).

## Verificarea 3: portul 80 este deja folosit

Dacă pe dispozitiv este instalat alt server web, acesta poate ține portul 80. Aflați cine ascultă:

```bash
sudo ss -ltnp | grep ':80 '
```

Opriți și dezactivați celălalt server (de exemplu `sudo systemctl disable --now nginx`), apoi reporniți `uavcast-web`.

## Verificarea 4: portul serverului a fost schimbat

**Aplicație → Setări → Port server** mută interfața web pe alt port, iar adresa devine `http://<device-ip>:<port>/`. Dacă nu vă amintiți portul, citiți-l de pe dispozitiv:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Verificarea 5: toate paginile trec la Aplicație

Asta este normal până când o licență este activă pe dispozitiv. Activați-o la **Aplicație → Manager de licențe**. Dacă eșuează, vezi [Licența nu se activează](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/).

## Verificarea 6: instalatorul nu s-a terminat

Dacă `uavcast-web` nu există (`Unit uavcast-web.service could not be found`), instalarea s-a oprit devreme. Vezi [Instalarea eșuează](https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/).

## Încă fără succes?

Trimiteți rezultatul comenzilor `systemctl status uavcast-web` și `journalctl -u uavcast-web --since yesterday`, plus `/opt/uavcast-pro/installer.log`, la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Vezi și: [Instalarea UAVcast-Pro](https://docs.uavmatrix.com/ro/get-started/installation/) · [Setările aplicației](https://docs.uavmatrix.com/ro/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/
