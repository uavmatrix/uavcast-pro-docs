# Radijo skirtukas

> Peržiūrėkite gyvas RC kanalų PWM reikšmes ir RSSI iš skrydžio valdiklio UAVcast-Pro Radijo skirtuke, kad patikrintumėte siųstuvo jungiklius ir RC kamerų perjungimą.

Radijo skirtukas rodo RC įvestį, kurią skrydžio valdiklis gauna iš jūsų siųstuvo: kiekvieno kanalo PWM reikšmę ir RSSI (signalo stiprumą). Juo patikrinkite jungiklių priskyrimą, pavyzdžiui, kanalą, kurį naudojate [RC kamerų perjungimui](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/), be antžeminės stoties prijungimo. Atidarykite **Skrydžio žemėlapis → Radijas**.

![Radijo skirtukas su RSSI ženkliuku, keturiais pagrindiniais kanalais ir papildomais kanalais, visi rodo 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Skrydžio žemėlapis → Radijas ant stendinio įrenginio be RC imtuvo, todėl visi kanalai rodo 0.*

## Ką matote

- **RSSI**: skrydžio valdiklio perduodamas imtuvo signalo stiprumas, įvertintas kaip **Nėra signalo**, **Silpnas**, **Vidutinis**, **Geras** arba **Puikus**. Reikia, kad RSSI būtų nustatytas skrydžio valdiklyje (ArduPilot atveju `RSSI_TYPE`).
- **Pagrindiniai valdikliai**: **1 kanalas – posvyris**, **2 kanalas – polinkis**, **3 kanalas – droselis** ir **4 kanalas – posūkis**, pagal Mission Planner išdėstymą.
- **Papildomi kanalai**: likę kanalai.

PWM reikšmės paprastai svyruoja nuo 1000 (min.) iki 2000 (maks.). Kanalas, kuris niekada nejuda, reiškia, kad jis nepriskirtas siųstuve arba imtuvas jo nesiunčia.

Reikšmės gaunamos iš skrydžio valdiklio pranešimo `RC_CHANNELS`, todėl jos atnaujinamos tik tada, kai skrydžio valdiklio ryšys yra **Prisijungta**.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/radio/
