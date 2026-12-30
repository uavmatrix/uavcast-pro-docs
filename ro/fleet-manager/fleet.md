# Flotă

> Pagina Flotă listează toate dronele din organizația dumneavoastră, cu starea în timp real, bateria și ultima activitate. De aici asociați drone și deschideți comenzile.

**Flotă** (în bara laterală **Gestionarea flotei → Flotă**) listează toate dronele din organizația selectată. Se actualizează în timp real, așa că o puteți lăsa deschisă pe un ecran mare, lângă [harta](https://docs.uavmatrix.com/ro/fleet-manager/map/).

![Pagina Flotă cu o grilă de carduri pentru drone, cu starea ONLINE și OFFLINE, bateria și ultima activitate](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Pagina Flotă cu 46 de drone: carduri ONLINE cu nivelul bateriei și carduri OFFLINE estompate, cu orele «Ultima activitate».*

## Carduri pentru drone

Antetul afișează **Drone (n)**. Fiecare card arată:

- **Nume** și o insignă de stare: **ONLINE**, **OFFLINE** sau **ASOCIERE**.
- **Baterie** în procente. Devine galbenă sub 50 % și roșie sub 20 %.
- **Ultima activitate**, sub formă de timp relativ. Cardurile offline sunt estompate.
- **Reasociere necesară**, când drona trebuie asociată din nou (vezi [Reasocierea unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

O dronă este considerată offline după **20 de secunde** fără niciun mesaj de la UAVcast-Pro, care trimite un heartbeat la fiecare 5 secunde.

Fiecare card are două butoane:

- **Operațiuni** deschide [panoul de control](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-control/): moduri de zbor, armare și dezarmare, misiuni.
- **Detalii** deschide [pagina dronei](https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/): telemetrie în timp real, terminal, jurnale, acțiuni de sistem, redenumire și eliminare.

## Butoanele paginii

- **Asociază dispozitiv** pornește [asistentul de asociere](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/). Doar proprietarii și administratorii.
- **Reîncarcă** reîncarcă lista.
- **Aveți nevoie de mai multe dispozitive?** → **Vezi planurile** deschide magazinul UAVmatrix, unde cumpărați mai multe licențe UAVcast-Pro. Vezi [Licențele](https://docs.uavmatrix.com/ro/fleet-manager/licenses/).

## Bannerul de reasociere

Când una sau mai multe drone folosesc un certificat de conexiune mai vechi, în partea de sus apare un banner cu textul **n drone trebuie reasociate**. Reasociați fiecare dronă din listă o singură dată; își păstrează numele și istoricul. Vezi [Reasocierea unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Pagina Flotă cu bannerul de reasociere și insignele Reasociere necesară pe două carduri](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Pagina Flotă cu bannerul „2 drone trebuie reasociate” și insigna Reasociere necesară pe cele două carduri afectate.*

## Sfaturi pentru flote mari

- **Denumiți dronele pentru hartă.** Numele apar pe etichetele de pe hartă și în listele de atribuiri. Un număr de înmatriculare sau un rol („Inspecție-07”) este mai util decât numele de gazdă implicit. Redenumiți-le din pagina dronei.
- **Dați fiecărei drone propria culoare.** Fleet Manager atribuie automat culori dintr-o paletă de 24 de culori. Setați o culoare fixă din panoul de control (**Schimbă culoarea pe hartă**) pentru dronele pe care echipa trebuie să le recunoască dintr-o privire.
- **Folosiți organizații ca să separați clienții.** Fiecare dronă aparține unei singure organizații. Dacă lucrați pentru mai mulți clienți, care trebuie să vadă doar dronele proprii, creați câte o organizație pentru fiecare.

Source: https://docs.uavmatrix.com/ro/fleet-manager/fleet/
