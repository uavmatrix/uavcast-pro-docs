# Subtensiune și limitarea procesorului

> UAVcast-Pro afișează Tensiune prea mică sau Încetinită? Dimensionați sursa de alimentare pentru Pi, modem și cameră, reparați cablurile subțiri și răcirea și opriți resetările.

Rândul **Sursă de alimentare** din panou arată un avertisment, modemul cade, legătura cu controlerul de zbor se resetează sau Pi-ul repornește în zbor. Pe o dronă, o sursă subdimensionată produce mai multe defecte ciudate decât orice setare software.

![Cardul de stare din panou cu rândul Sursă de alimentare sub Sistem, care arată Stabilă](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Panou de control → card de stare. Rândul Sursă de alimentare este sub Sistem; aici arată Stabilă. Avertismentele înlocuiesc acest text, așa cum sunt listate mai jos.*

| Rândul Sursă de alimentare | Înseamnă |
| --- | --- |
| **Stabilă** | Nicio subtensiune sau limitare de la pornire |
| **Tensiune prea mică – folosește o sursă mai puternică** | Tensiunea sursei este sub ce are nevoie Pi-ul în acel moment |
| **Tensiunea a scăzut de la pornire** | S-a întâmplat mai devreme, de exemplu când s-a conectat modemul sau când au pornit motoarele |
| **Încetinită (căldură sau alimentare)** | Procesorul rulează mai lent ca să se protejeze de căldură sau de tensiune mică |

Valorile vin de la firmware-ul Raspberry Pi, deci sunt disponibile doar pe un Raspberry Pi.

## Verificarea 1: dimensionați sursa pentru tot ce alimentează

Pi-ul alimentează modemul și camera USB prin porturile sale USB. Un modem 4G trage curentul maxim când se conectează și când semnalul este slab.

1. Folosiți un BEC sau un stabilizator de 5 V, cu o capacitate mult peste curentul total al Pi-ului, al modemului, al camerei și al oricărui alt consumator de pe aceeași linie. Specificațiile oficiale ale sursei Raspberry Pi arată ce cere fiecare model.
2. Nu alimentați niciodată Pi-ul din portul TELEM sau USB al controlerului de zbor.
3. Dacă modemul trage mai mult decât poate trece Pi-ul, alimentați modemul direct de la stabilizator, printr-un hub USB cu alimentare sau printr-un cablu USB cu alimentare separată.

## Verificarea 2: cabluri și conectori

Cablurile subțiri sau lungi pierd tensiune sub sarcină. Folosiți cabluri de alimentare scurte și groase și un cablu USB bun pentru modem. Un cablu care este bun pentru încărcătorul unui telefon poate totuși să provoace subtensiune la curent maxim.

## Verificarea 3: căldura

**Temperatură**, de sub **Informații sistem**, arată temperatura procesorului. Un Pi care codifică video într-o carcasă închisă, la soare, se încinge. Adăugați un radiator sau un ventilator mic și asigurați aerisire carcasei. Un Pi 5 are nevoie de răcire activă pentru codificare continuă.

## Verificarea 4: verificați după remediere

**Tensiunea a scăzut de la pornire** rămâne până la următoarea pornire. Reporniți, rulați o misiune tipică pe banc (modem conectat, cameră care transmite) și confirmați că rândul rămâne **Stabilă**.

## Încă apar avertismente?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) și trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, cu o fotografie a cablajului de alimentare. Descărcarea jurnalelor include evenimentele de alimentare și USB din kernel, în `diagnostics.txt`.

Vezi și: [Cerințe hardware](https://docs.uavmatrix.com/ro/get-started/hardware-requirements/) · [Panou de control](https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/undervoltage-and-throttling/
