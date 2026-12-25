# Mga role at pahintulot

> Ang eksaktong matrix ng pahintulot para sa mga role ng Owner, Admin at Viewer sa Fleet Manager: pag-pair, mga command sa lipad, terminal, misyon, VPN at team.

May tatlong role ang Fleet Manager, itinatakda bawat organisasyon. Puwedeng Admin ang isang tao sa isang organisasyon at Viewer sa iba.

| Role | Sa madaling sabi |
| --- | --- |
| **Owner** | Lahat ng kayang gawin ng Admin, at dagdag pa ang pagbura ng organisasyon at paglipat ng pagmamay-ari. Iisa lang bawat organisasyon: ang taong gumawa nito, o ang taong nilipatan ng pagmamay-ari. |
| **Admin** | Namamahala sa fleet: nagpa-pair at nag-aalis ng drone, nagpapadala ng command, nagbubukas ng terminal, nagpaplano at nag-a-upload ng misyon, namamahala sa VPN at mga stream binding, at namamahala sa team. |
| **Viewer** | Read-only. Nakikita ang dashboard, fleet, live na mapa, history ng lipad, misyon, network at team, pero hindi makapagbago o makapag-utos ng kahit ano. |

Ang mga bagong miyembro ay iniimbitahan bilang Admin o Viewer. Nalilipat lang ang role ng Owner sa pamamagitan ng [Ilipat ang pagmamay-ari](https://docs.uavmatrix.com/fil/fleet-manager/team/#transfer-ownership).

## Matrix ng pahintulot

Galing ang matrix sa mga patakaran sa pahintulot na ipinapatupad ng Fleet Manager sa server, kaya hindi lang nakatagong button ang pumipigil.

| Aksyon | Owner | Admin | Viewer |
| --- | --- | --- | --- |
| **Fleet at mga drone** |  |  |  |
| Tingnan ang dashboard, listahan ng fleet, mga pahina ng UAV at live na mapa | ✓ | ✓ | ✓ |
| Panoorin ang playback ng history ng lipad | ✓ | ✓ | ✓ |
| I-save, palitan ang pangalan at burahin ang mga pinangalanang lipad | ✓ | ✓ | – |
| I-pair ang drone (**I-pair ang device**) | ✓ | ✓ | – |
| Palitan ang pangalan ng drone, palitan ang kulay nito sa mapa | ✓ | ✓ | – |
| Alisin ang drone | ✓ | ✓ | – |
| **Mga command** |  |  |  |
| Palitan ang flight mode, RTL, Loiter, Circle | ✓ | ✓ | – |
| I-arm, i-disarm, pilit na i-arm | ✓ | ✓ | – |
| Preflight calibration | ✓ | ✓ | – |
| Simulan, itigil at basahin ang mga misyon sa drone | ✓ | ✓ | – |
| I-reboot o i-shutdown ang companion computer | ✓ | ✓ | – |
| SSH **Terminal** sa pahina ng UAV | ✓ | ✓ | – |
| **Buksan sa proxy** (web interface ng UAVcast-Pro sa pamamagitan ng Fleet Manager) | ✓ | ✓ | – |
| **Mga misyon** |  |  |  |
| Tingnan ang mga naka-save na misyon | ✓ | ✓ | ✓ |
| Gumawa, mag-edit at magbura ng misyon | ✓ | ✓ | – |
| **I-upload sa drone** | ✓ | ✓ | – |
| **Network at VPN** |  |  |  |
| Tingnan ang pahina ng Network, mga device at stream binding | ✓ | ✓ | ✓ |
| Tingnan ang VPN auth key at ang **Command ng koneksyon ng GCS** | ✓ | ✓ | – |
| I-enable ang VPN, gumawa ng auth key, **I-push sa drone** | ✓ | ✓ | – |
| Palitan ang pangalan, palitan ang uri, o alisin ang mga VPN device | ✓ | ✓ | – |
| Magdagdag, mag-pause o mag-alis ng stream binding | ✓ | ✓ | – |
| Burahin ang VPN network | ✓ | ✓ | – |
| **Team** |  |  |  |
| Tingnan ang mga miyembro at role | ✓ | ✓ | ✓ |
| Mag-imbita ng miyembro (bilang Admin o Viewer) | ✓ | ✓ | – |
| Palitan ang role ng miyembro (maliban sa Owner) | ✓ | ✓ | – |
| Alisin ang miyembro (maliban sa Owner), bawiin ang mga imbitasyon | ✓ | ✓ | – |
| Ilipat ang pagmamay-ari | ✓ | – | – |
| **Organisasyon at mga setting** |  |  |  |
| Palitan ang pangalan ng organisasyon, i-edit ang paglalarawan nito | ✓ | ✓ | – |
| Palitan ang retention ng telemetry, burahin ang history | ✓ | ✓ | – |
| Burahin ang organisasyon | ✓ | – | – |
| **Lahat** |  |  |  |
| Gamitin ang FleetBot, gumawa at isara ang sariling support ticket | ✓ | ✓ | ✓ |
| I-edit ang sariling profile (sa UAVmatrix account) | ✓ | ✓ | ✓ |

> **Puwedeng mamahala ng ibang Admin ang Admin**
>
> Puwedeng mag-imbita ng bagong Admin ang Admin, ibaba sa Viewer ang ibang Admin, at alisin ang ibang Admin. Ibigay lang ang Admin role sa mga taong mapagkakatiwalaan mo sa buong fleet. Ang Owner lang ang miyembrong hindi mababago ng Admin.

> **Ang nakikita ng Viewer**
>
> Parehong mga pahina ang nakikita ng Viewer, pero walang mga kontrol. Ipinapakita ng control panel ng UAV sa Viewer ang live na status at mga log, pero walang button ng flight mode, misyon o arm at walang tab na Terminal. Sa **Network**, hindi nakikita ng Viewer ang VPN auth key: *Mga Owner at Admin lang ang nakakakita ng VPN auth key.* Sinusuri din ng Fleet Manager ang bawat command sa server, kaya hindi makapagpapadala ng command ang Viewer sa ibang paraan.

## Pagpili ng role para sa business na fleet

| Tao | Iminumungkahing role |
| --- | --- |
| Fleet manager o operations manager | Owner (isang tao) |
| Mga piloto, technician, ang taong nagpa-pair ng bagong airframe | Admin |
| Mga customer na sumusubaybay sa trabaho nila nang live, management, auditor | Viewer |
| Mga contractor na kailangang magpalipad ng drone mo | Admin, aalisin kapag tapos na ang trabaho |

## Hindi role: super admin

May hiwalay na support role ang staff ng UAVmatrix sa lahat ng organisasyon. Ginagamit ito sa mga gawain ng support, gaya ng [pagdaragdag ng karagdagang email ng license](https://docs.uavmatrix.com/fil/fleet-manager/licenses/#licenses-bought-with-another-email) sa isang account. Hindi ito bahagi ng organisasyon mo at hindi ito maitatalaga.

Source: https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/
