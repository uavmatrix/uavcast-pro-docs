# Dronas Fleet Manager rodomas kaip neprisijungęs

> Susietas dronas Fleet Manager rodomas kaip Neprisijungta arba reikia susieti iš naujo? Patikrinkite drono internetą, išeinantįjį 8883 prievadą, UAVcast-Pro Parko valdymą ir licenciją.

Dronas susietas, bet Fleet Manager jį rodo kaip **Neprisijungta** (pilka spalva parko žemėlapyje), jo telemetrija nebeatsinaujina arba jame rodomas ženklelis **Reikia susieti iš naujo**.

Fleet Manager droną pažymi kaip neprisijungusį, kai iš jo 20 sekundžių negaunama jokių duomenų. Dronas su Fleet Manager bendrauja per šifruotą MQTT ryšį, naudodamas savo paties interneto ryšį.

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Neprisijungta, o UAVcast-Pro Parko valdymas rodo Atjungta | Dronas neturi interneto arba užblokuotas 8883 prievadas | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Ženklelis Reikia susieti iš naujo arba Šis dronas turi būti susietas iš naujo | Dronas turi senąjį sertifikatą | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Neprisijungta iš karto po UAVcast-Pro perdiegimo ar atstatymo | Susiejimas drone pašalintas | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Prisijungęs, bet nerodoma padėtis ar akumuliatorius | Skrydžio valdiklis neprijungtas prie UAVcast-Pro | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/#check-4) |

## 1 patikra: Drono ryšys su Fleet Manager

1. Drone atidarykite UAVcast-Pro ir eikite į **Parko valdymas**. **Parko ryšys** rodo **Prisijungta** arba **Atjungta**, o **Paskutinis prisijungimas** – kada ryšys buvo paskutinį kartą.
2. Jei rodoma **Atjungta**, patikrinkite, ar dronas turi internetą: valdymo skydelio eilutę **Mobilusis ryšys** arba įrenginyje komandą `curl -I https://fleet-manager.uavmatrix.com`. Pirmiausia ištaisykite ryšį pagal [4G modemas prijungtas, bet interneto nėra](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/).
3. Dronas turi galėti atidaryti **išeinantįjį TCP ryšį per 8883 prievadą** (MQTT per TLS). Kai kurie įmonių tinklai, viešas Wi-Fi ir kai kurie IoT SIM planai leidžia tik žiniatinklio prievadus. Išbandykite kitą tinklą arba paprašykite operatoriaus atverti 8883 prievadą.
4. Patikrinkite įrenginio datą ir laiką komanda `date`. Ryšys naudoja sertifikatus, o jie neveikia įrenginyje su neteisingu laikrodžiu.
5. Įsitikinkite, kad licencija drone dar aktyvi (**Programa → Licencijų tvarkytuvė**).

## 2 patikra: Reikia susieti iš naujo

Fleet Manager pakeitė, kaip dronai jungiasi, todėl anksčiau susieti dronai turi būti susieti dar kartą. Nieko neprarandama: dronas išlaiko savo pavadinimą ir istoriją, o Fleet Manager jo šalinti nereikia.

1. Programoje UAVcast-Pro, drone, atidarykite **Parko valdymas** ir paspauskite **Atjungti nuo parko**, tada patvirtinkite.
2. Paspauskite **Prisijungti prie Fleet Manager**. Atsiras 8 skaitmenų **Susiejimo kodas** su atgaline skaičiuote.
3. Fleet Manager eikite į **Parkas → Susieti įrenginį**, pasirinkite organizaciją ir įveskite kodą.

## 3 patikra: Dronas prarado susiejimą

Iš naujo įdiegus su duomenų bazės atstatymu arba paspaudus **Atstatyti duomenų bazę** ar **Atjungti nuo parko**, drone pašalinamas susiejimas ir dronas nustoja siųsti duomenis. Susiekite jį iš naujo, kaip 2 patikroje. Susiejant su ta pačia organizacija, naudojamas jau esantis drono įrašas.

## 4 patikra: Prisijungęs, bet be telemetrijos

Padėtį, akumuliatorių ir skrydžio režimą perduoda skrydžio valdiklis. Jei dronas prisijungęs, bet šie laukai tušti, UAVcast-Pro negirdi skrydžio valdiklio: žr. [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/).

## Dronas vis dar neprisijungęs

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) iš drono pasirinkę **Visi žurnalai** ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** nurodydami drono pavadinimą ir organizaciją. Daugiau Fleet Manager problemų aprašyta [Fleet Manager trikčių šalinimas](https://docs.uavmatrix.com/lt/fleet-manager/troubleshooting/).

Susiję: [Drono susiejimas su Fleet Manager UAVcast-Pro](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/
