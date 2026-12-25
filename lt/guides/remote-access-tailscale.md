# Nuotolinė prieiga su Tailscale

> Pasiekite droną per LTE su Tailscale ir UAVcast-Pro be prievadų peradresavimo: prisijunkite per URL arba autentifikavimo raktą, pridėkite nešiojamąjį kaip GCS ir išjunkite raktų galiojimo pabaigą.

Tailscale yra VPN, pagrįstas WireGuard. Jei jūsų komanda jau juo naudojasi, tai greičiausias būdas pasiekti droną per 4G: dronas ir nešiojamasis kompiuteris prisijungia prie to paties tailnet tinklo ir bendrauja savo `100.x.y.z` adresais.

Neturite tailnet tinklo? Fleet Manager VPN, kuris įeina į jūsų licenciją, daro tą patį be Tailscale paskyros: žr. [Skrydis už regos ribų per 4G](https://docs.uavmatrix.com/lt/guides/bvlos-4g/) ir [Dronų parko įtraukimas](https://docs.uavmatrix.com/lt/guides/fleet-onboarding/).

**Jums reikės:** UAVcast-Pro su interneto ryšiu drone (Wi-Fi arba modemu), Tailscale paskyros ir Tailscale kliento nešiojamajame kompiuteryje.

## 1. Drono prisijungimas prie Tailscale

1. UAVcast-Pro atidarykite **Virtualus privatus tinklas**.

2. Nustatykite **Įjungti VPN** į **Taip**, o **Paslaugos** – į **Tailscale**.

3. Pasirinkite prisijungimo būdą:

   - **Prisijungimas per naršyklę**: spauskite **Generuoti prisijungimo URL**, tada **Autentifikuoti šį įrenginį** ir prisijunkite su savo Tailscale paskyra atsidariusiame puslapyje.
   - **Autentifikavimo raktas**: Tailscale administravimo konsolėje sukurkite autentifikavimo raktą, įklijuokite jį į **Autentifikavimo raktas**, jei norite, nustatykite **Pagrindinio kompiuterio vardas (neprivaloma)** ir spauskite **Prisijungti su autentifikavimo raktu**. Tai naudokite, kai dronus ruošiate kitam žmogui arba iš karto daugeliui.

4. Palaukite **Prisijungta**. Užsirašykite **IPv4 adresas** (100.x.y.z).

![Virtualus privatus tinklas puslapis: Įjungti VPN – Taip, Paslaugos – Tailscale, skirtukai Fleet Manager, Prisijungimas per naršyklę ir Autentifikavimo raktas, o VPN informacija rodo Neprisijungta](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtualus privatus tinklas su Paslaugos – Tailscale prieš drono prisijungimą (Neprisijungta). Po prisijungimo skiltyje VPN informacija rodoma ryšio informacija.*

> **Dronams išjunkite raktų galiojimo pabaigą**
>
> Tailscale įrenginių raktai baigia galioti, ir dronas su pasibaigusiu raktu nebeprisijungia prie tailnet tinklo, kol kas nors jo vėl neprijungs. Lauke **Baigiasi** matote, kada tai nutiks. Tailscale administravimo konsolėje išjunkite raktų galiojimo pabaigą dronams, kuriuos diegiate.

## 2. Nešiojamojo kompiuterio prijungimas prie to paties tailnet

Įdiekite Tailscale nešiojamajame kompiuteryje ir prisijunkite su ta pačia paskyra arba tailnet tinklu. Paleiskite `tailscale status`: dronas turi būti sąraše. Tada:

```bash
ping <drone tailscale ip>
```

Atidarykite drono žiniatinklio sąsają adresu `http://<drone tailscale ip>/`.

## 3. Telemetrijos ir vaizdo siuntimas į nešiojamąjį kompiuterį

1. UAVcast-Pro eikite į **Antžeminės stotys** ir spauskite **Pridėti paskirties vietą**.
2. Lauke **Paskirties IP arba serveris** įveskite **nešiojamojo kompiuterio** Tailscale IPv4 adresą (nešiojamajame kompiuteryje paleiskite `tailscale ip -4`).
3. Įjunkite **Įjungti telemetriją** ir **Įjungti vaizdą**.
4. Leiskite įeinantį UDP 14550 ir 5600 nešiojamojo kompiuterio ugniasienėje. Windows dažnai Tailscale adapterį laiko viešuoju tinklu.

Atidarykite QGroundControl arba Mission Planner. Telemetrija ateina per UDP 14550, o vaizdas – per UDP 5600.

## 4. Ryšio kokybės patikrinimas

Lauke **Per relę** puslapyje **Virtualus privatus tinklas** rodoma, ar srautas keliauja per Tailscale relę. Relė veikia, bet prideda delsos. Kai kurie mobiliojo ryšio operatoriai neleidžia tiesioginių ryšių, todėl bandykite su tuo operatoriumi, su kuriuo skraidote.

## Trikčių šalinimas

- Nepavyksta pasiekti drono ping komanda: [VPN prijungtas, bet nepavyksta pasiekti drono](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/)
- Ping veikia, telemetrijos nėra: [Antžeminėje stotyje nėra telemetrijos](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/)
- Jei dronas vėliau susiejamas su Fleet Manager ir pasirenkate **Pakeisti esamą VPN į Fleet Manager tinklą**, jis palieka jūsų tailnet tinklą ir prisijungia prie organizacijos tinklo.

Source: https://docs.uavmatrix.com/lt/guides/remote-access-tailscale/
