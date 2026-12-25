# Antžeminės stoties prijungimas

> Prijunkite QGroundControl ar Mission Planner kompiuterį prie organizacijos VPN vienu Tailscale komandos paleidimu ir pradėkite gauti dronų vaizdą bei telemetriją.

Antžeminė stotis (GCS) – tai nešiojamasis ar stacionarus kompiuteris, kuriame veikia QGroundControl, Mission Planner ar panaši programa. Kad per Fleet Manager gautumėte drono vaizdą ir telemetriją, antžeminė stotis prisijungia prie jūsų organizacijos privataus VPN. Vėliau [srautų priskyrimais](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/) nusprendžiate, kurie dronai siųs į ją srautus.

Kiekvienai antžeminei stočiai tai užtrunka apie penkias minutes.

## Prieš pradedant

- **Savininko arba administratoriaus vaidmuo.** Stebėtojai mato puslapį **Tinklas**, bet ne autentifikavimo raktą ir ne prisijungimo komandą, negali įjungti VPN ar konfigūruoti įrenginių. Jie mato *Paprašykite šios organizacijos savininko arba administratoriaus prijungti naują įrenginį prie VPN.*
- **VPN įjungtas** organizacijai. Jei **Tinklas** rodo **Įjungti VPN tinklą**, pirmiausia jį pasirinkite. Žr. [Tinklas ir VPN](https://docs.uavmatrix.com/lt/fleet-manager/network/).
- **Administratoriaus teisės antžeminės stoties** kompiuteryje, kad įdiegtumėte Tailscale ir paleistumėte vieną komandą.
- Bent vienas dronas, [susietas](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/) ir prijungtas prie VPN.

> **Fleet Manager veikia su savo VPN serveriu**
>
> Organizacijos tinklas naudoja Tailscale klientą, bet valdymo serverį teikia pats Fleet Manager, o ne tailscale.com paskyra. Registruotis Tailscale nereikia. Jei kompiuteris jau yra kitame Tailscale tinkle, žemiau esanti komanda perkels jį į jūsų organizacijos tinklą.

## Prijunkite antžeminę stotį prie VPN

1. **Įdiekite Tailscale** antžeminės stoties kompiuteryje iš [tailscale.com/download](https://tailscale.com/download) (Windows, macOS arba Linux).

2. **Nukopijuokite prisijungimo komandą.** Fleet Manager atidarykite **Tinklas**, likite skirtuke **Įrenginiai** ir raskite **Prijungti įrenginį**. Po **GCS prisijungimo komanda** nukopijuokite komandą. Ji atrodo taip:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kortelė Prijungti įrenginį su įspėjimu tik GCS kompiuteriui ir komanda tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Tinklas → Įrenginiai → Prijungti įrenginį, su įspėjimu tik GCS kompiuteriui ir kopijavimo mygtuku šalia komandos (autentifikavimo raktas užtemdytas).*

   > **Tik antžeminei stočiai**
   >
   > Nekopijuokite šios komandos į UAVcast-Pro ir nevykdykite jos drone. Dronai prisijungia prie VPN susiejimo metu arba naudojant **Siųsti į droną** tame pačiame puslapyje.

3. **Paleiskite komandą su administratoriaus teisėmis.**

   - Windows: atidarykite **Terminal** arba **PowerShell** su **Run as administrator** ir įklijuokite komandą.
   - macOS ir Linux: įklijuokite ją terminale, prieš komandą įrašę `sudo`.

   Kai komanda baigiasi be klaidos, kompiuteris yra tinkle. `tailscale status` parodo dronus ir kitus įrenginius, kuriuos jis mato.

4. **Raskite kompiuterį skiltyje Prijungti įrenginiai.** Grįžę į Fleet Manager, kompiuteris pasirodo skiltyje **Prijungti įrenginiai** su savo kompiuterio vardu ir `100.x.y.z` adresu. Jei per kelias sekundes jis nepasirodo, pasirinkite **Sinchronizuoti**. Naujas įrenginys turi tipą **Nežinomas**, o juosta praneša, kiek įrenginių reikia sukonfigūruoti.

5. **Pažymėkite jį kaip antžeminę stotį.** Stulpelyje **Tipas** pasirinkite **Konfigūruoti**. Pasirinkite **Antžeminė valdymo stotis (GCS)**, tada pasirinkite **Tęsti** ir **Baigti sąranką**.

   ![Įrenginio sąrankos vedlys klausia, koks tai įrenginys, pasirinkta antžeminė valdymo stotis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialogas Konfigūruoti: „Koks tai įrenginys?“ su pasirinkta Antžeminė valdymo stotis (GCS) nešiojamajam kompiuteriui ops-laptop-03.*

Kompiuteris dabar turi **GCS** ženklelį ir pasirodo sąraše **Antžeminė stotis**, kai pridedate srauto priskyrimą.

> **Antžeminės stotis pavadinkite pagal asmenį ar pareigas**
>
> Įrenginio veiksmų meniu (mygtukas **⋯**) pasirinkite **Pervadinti** ir suteikite pavadinimą, pavyzdžiui, „Lauko nešiojamas kompiuteris – Komanda Šiaurė“. Priskyrimų sąrašus didelame parke lengviau skaityti.

## Pradėkite gauti droną

1. Eikite į **Tinklas → Srautų priskyrimai** ir pasirinkite **Pridėti priskyrimą**.

2. Lauke **Dronas** pasirinkite droną, lauke **Antžeminė stotis** – antžeminę stotį, tada pasirinkite **Sukurti priskyrimą**. Dronas turi būti prisijungęs.

3. Perskaitykite prievadus stulpelyje **Prievadai**, pavyzdžiui, `5600 / 14550`.

4. Antžeminės valdymo programoje klausykite tų prievadų:

   - **QGroundControl:** telemetrija prie UDP 14550 prisijungia automatiškai. Vaizdui atidarykite **Application Settings → Video** (senesnėse versijose – **General**), nustatykite **Source** į **UDP h.264 Video Stream**, o UDP prievadą – į priskyrimo vaizdo prievadą (naujesnėse versijose – **UDP URL** `0.0.0.0:<port>`). Kitiems dronams pridėkite UDP ryšį su kiekvieno priskyrimo telemetrijos prievadu skiltyje **Application Settings → Comm Links**.
   - **Mission Planner:** prisijungimo sąraše pasirinkite **UDP**, pasirinkite **Connect** ir įveskite telemetrijos prievadą.

Daugiau informacijos, įskaitant kelis dronus vienoje antžeminėje stotyje: [Srautų priskyrimai](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/) ir [Srauto siuntimas į kelias antžemines stotis](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/).

## Autentifikavimo raktas

Komandoje yra daugkartinis organizacijos tinklo raktas. Jis galioja 90 dienų ir tinka bet kiekvienam antžeminių stočių skaičiui. Savininkai ir administratoriai gali pasirinkti atnaujinimo mygtuką kortelėje **Prijungti įrenginį**, kad sukurtų naują raktą. Antžeminės stotys, kurios jau prisijungė, lieka prijungtos. Jei kortelėje rodoma **Galiojančio autentifikavimo rakto nėra. Sugeneruokite naują raktą įrenginiams prijungti.**, raktas baigėsi. Sukurkite naują.

## Pašalinkite antžeminę stotį

Puslapyje **Tinklas → Įrenginiai** atidarykite įrenginio veiksmų meniu ir pasirinkite **Pašalinti įrenginį**. Tai pašalina jį iš VPN ir ištrina jo srautų priskyrimus. Kad vėliau vėl prisijungtų, paleiskite prisijungimo komandą iš naujo.

## Trikčių šalinimas

- **Komanda nepavyksta arba baigiasi laikas:** patikrinkite, ar kompiuteris gali pasiekti `https://vpn-connect.uavmatrix.com` ir ar raktas nepasibaigęs.
- **Antžeminė stotis prisijungusi, bet nėra telemetrijos ar vaizdo:** patikrinkite, ar yra priskyrimas, ar įjungti **Vaizdas** ir **Telemetrija** ir ar antžeminės stoties programa klauso priskyrimo prievadų. Windows ugniasienė dažnai blokuoja įeinantį UDP naujai programai. Žr. [Nėra telemetrijos antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/) ir [Nėra vaizdo antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/).
- **Negalima pasiekti drono per VPN:** žr. [VPN prisijungęs, bet dronas nepasiekiamas](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/
