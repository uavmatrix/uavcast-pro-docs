# Suprapuneri pe hartă

> Afișați spațiul aerian, aeroporturile, radarul de ploaie, vântul și traficul aerian pe harta MavCraft GCS, obțineți cheia openAIP gratuită și alegeți etichetele, liniile de direcție și valorile implicite de planificare.

Aceste secțiuni din fila **Hartă** aleg ce se desenează peste hartă. Pentru harta în sine, vezi [Harta](https://docs.uavmatrix.com/ro/mavcraft/settings/map/).

## Spațiul aerian și aeroporturile

![Secțiunea Spațiul aerian și aeroporturile: Spațiu aerian pornit, tipurile Interzis, Restricționat, Pericol, Controlat și Altele, Ascunde peste 1500 m, umplere, verificare misiune și un câmp pentru cheia openAIP](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-airspace.webp)

Spațiul aerian are nevoie de o cheie gratuită de la openAIP:

1. Creați un cont pe [openaip.net](https://www.openaip.net/) și conectați-vă.
2. Deschideți profilul dumneavoastră și mergeți la **API clients**.
3. Creați un client și copiați **Cheia API**.
4. Lipiți-o în **Cheie openAIP** și faceți clic pe **Salvează**.

Apoi alegeți ce tipuri să afișați și ascundeți spațiul aerian care începe mult deasupra dumneavoastră cu **Ascunde peste**. **Verificare misiune** avertizează în Plan când ruta trece prin spațiu aerian sau se apropie de un aeroport.

- **Preia pe măsură ce se mișcă harta** încarcă spațiul aerian pentru țările din vedere și îl păstrează pentru zbor offline.
- **Fișiere OpenAir** importă un fișier de la autoritatea sau clubul dumneavoastră. Nu are nevoie de cheie.
- **Aeroporturi**, **Heliporturi** și **Inel în jurul aeroporturilor** nu au nevoie de cheie. Faceți clic pe **Actualizează** o singură dată ca să descărcați lista aeroporturilor.

> **avertisment**
>
> Este doar pentru planificare. Verificați mereu hărțile oficiale și NOTAM-urile înainte de zbor.

## Meteo

![Prima parte a secțiunii Meteo: radar de ploaie cu sursă, opacitate și animație, și vânt cu înălțime, stil, densitate, bară meteo și prognoză](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-weather-radar.webp)

- **Arată radarul de ploaie:** ultimele două ore de ploaie, în mișcare. **Sursa radarului** poate fi și NEXRAD pentru SUA sau propria adresă.
- **Arată vântul:** vântul ca linii sau săgeți în mișcare. **Înălțime: Auto** urmărește vehiculul dumneavoastră.
- **Bara meteo pe hartă:** glisoare pentru timp și înălțime, chiar pe hartă.
- **Prognoză:** vântul până la 12 ore înainte.

![A doua parte a secțiunii Meteo: briefingul de la locul de lansare, cu butoanele Deschide informarea și Adaugă gadgetul meteo, și Limitele mele pentru vânt, rafale, ploaie, furtună, temperatură și indicele Kp](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-weather-limits.webp)

**Deschide informarea** arată meteo de la locul de lansare, oră cu oră, și spune **Da**, **Atenție** sau **Nu**, comparând cu **Limitele mele**. Setați limitele din manualul dronei dumneavoastră.

Hărțile cu vânt sunt gratuite pentru uz necomercial. Utilizatorii comerciali își adaugă propria cheie [Open-Meteo](https://open-meteo.com/en/pricing) în partea de jos a secțiunii.

## Straturile pluginului

Pluginurile pot adăuga propriile straturi pe hartă, cum sunt NOTAM-urile sau traficul maritim. Ele apar aici, fiecare cu un comutator, după ce ați instalat unul. Vezi [Pluginuri](https://docs.uavmatrix.com/ro/mavcraft/plugins/).

## Banda de telemetrie

![Secțiunea Banda de telemetrie: Arată pe vederea Zbor pornit, dimensiunea textului Normal și o căsuță pentru fiecare valoare](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-tele-strip.webp)

Un card mic pe vederea Zbor, cu cele mai importante cifre. Alegeți dimensiunea textului și bifați valorile pe care le doriți.

## Liniile de direcție

![Secțiunea Liniile de direcție: comutatoare pentru liniile Cap, Navigație, Punct de traseu, Curs și Viraj, cu culorile lor, lungimea liniei, săgeata vântului, detaliile la trecerea cursorului, iconița vehiculului și dimensiunea iconiței](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-lines.webp)

Linii colorate arată unde indică vehiculul și unde merge. **Arată legenda** pune pe hartă numele liniilor.

Secțiunea mai are **Săgeata vântului**, obstacolele din senzorii de **proximitate**, detaliile care apar când treceți cu cursorul peste un vehicul și mărimea și aspectul iconiței vehiculului.

| Linia | Culoarea | Arată |
| --- | --- | --- |
| Cap | Roșie | Unde indică nasul |
| Navigație | Verde | Capul pe care îl vrea pilotul automat |
| Punct de traseu | Portocalie | Direcția spre punctul de traseu curent |
| Curs | Neagră | Unde se mișcă de fapt vehiculul |
| Viraj | Cyan | Curba pe care zboară acum |

## Etichetele vehiculelor

![Secțiunea Etichetele vehiculelor: Arată setat la Flotă, cu Nume, Mod, Altitudine și Baterie % alese](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-vehicle-label.webp)

O etichetă deasupra fiecărui vehicul. **Flotă** arată etichete când există mai mult de un vehicul. Faceți clic pe valorile dorite în etichetă. Valorile din propriile scripturi Lua apar și ele aici:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Traficul ADS-B

![Secțiunea Traficul ADS-B: Arată trafic pornit, Arată trafic demonstrativ, indicativul de apel și altitudinea, și sursa traficului Doar vehiculul](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-adsb.webp)

Arată aeronave pilotate din apropiere. **Sursa traficului** este de unde vin:

- **Doar vehiculul:** un receptor ADS-B de pe dronă.
- **Receptor local (SBS):** dump1090, readsb sau PiAware în rețeaua dumneavoastră. Scrieți adresa și portul, de obicei `30003`.
- **Internet:** gratuit, dar cu câteva secunde întârziere și cu goluri. Nu îl folosiți niciodată ca să evitați o coliziune.

**Arată trafic demonstrativ** arată aeronave inventate, ca să vedeți cum arată.

### Planoare și avertismente de proximitate

![Planoare (OGN) cu Arată planoarele și parapantele dezactivat și distanțele de avertizare de proximitate: avertisment în 1000 m și 150 m pe verticală, atenționare în 3000 m și 300 m pe verticală](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-ogn.webp)

- **Arată planoarele și parapantele:** adaugă trackere FLARM, FANET și OGN din Open Glider Network, prin internet.
- **Avertisment în** și **Atenționare în:** cât de aproape trebuie să fie o aeronavă, lateral și în înălțime, ca să fiți avertizat. Primiți avertisment și când cursul ei o va aduce atât de aproape în 30 de secunde.

## Planificare

![Secțiunea Planificare: altitudinea implicită 30 m, altitudinea de decolare 10 m, cadrul altitudinii Relativ, verificarea înălțimii oprită, tipul punctului de traseu Dreaptă, menținere, raza de acceptare și viteza de croazieră](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-planning.webp)

Valorile de pornire pentru punctele de traseu noi din [Plan](https://docs.uavmatrix.com/ro/mavcraft/plan/). Punctele pe care le aveți deja nu se schimbă.

- **Cadrul altitudinii:** de la ce se măsoară înălțimea: punctul de start, nivelul mării sau solul de dedesubt.
- **Verifică înălțimea:** păstrează punctele noi la aceeași înălțime față de sol, și pe dealuri.
- **Tipul punctului de traseu:** **Dreaptă** merge de la punct la punct. **Spline** zboară pe o curbă netedă (ArduCopter și Rover).
- **Raza de acceptare:** 0 folosește setarea vehiculului.
- **Viteza de croazieră (pentru timpi):** folosită doar ca să calculeze durata zborului.

## Informații cursor

![Secțiunea Informații cursor: caseta de informații a cursorului pornită, poziția Cursor și coordonatele Zecimale](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-cursor-info.webp)

O casetă mică pe harta din Plan, cu poziția și înălțimea terenului sub mouse, plus distanța față de ultimul punct de traseu și față de punctul de start. Poate urma mouse-ul sau poate sta într-un colț. **Coordonate** pot fi zecimale, grade, minute și secunde, sau MGRS.

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/map-overlays/
