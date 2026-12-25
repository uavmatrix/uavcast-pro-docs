# Licenci UAVcast-Pro nelze aktivovat

> Oprava chyb Neplatný licenční klíč, Dosažen maximální počet aktivací a Aktivace licence se nezdařila v UAVcast-Pro: klíč, internet, volná místa a vyměněný hardware.

Klíč zadáte v **Aplikace → Správa licencí**, stisknete **Ověřit** a místo **Licence byla úspěšně aktivována** dostanete chybu. Dokud na tomto zařízení nebude aktivní licence, každá stránka vás vrátí na **Aplikace**.

> Pro aktivaci dronu potřebujete licenci UAVcast-Pro. Koupíte ji v obchodě UAVmatrix.
>
> [Koupit UAVcast-Pro](https://uavmatrix.com/cs/checkout) · [Zobrazit tarify a ceny](https://uavmatrix.com/cs/products)

![Stránka Aplikace se Správou licencí, polem pro licenční klíč, Podrobnostmi licence a tabulkou Aktivovaná zařízení](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikace → Správa licencí na aktivovaném zařízení: Podrobnosti licence a tabulka Aktivovaná zařízení, kde je toto zařízení označeno jako Aktuální.*

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Neplatný licenční klíč, nebo Neplatný formát licenčního klíče | Překlep, mezery navíc, nebo klíč pro jiný produkt | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/#check-1) |
| Dosažen maximální počet aktivací | Všechna místa pro zařízení u klíče jsou obsazena | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/#check-2) |
| Fungovalo dřív, po nové SD kartě nebo nové desce se ptá znovu | Zařízení se počítá jako nové | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/#check-3) |
| Aktivace licence se nezdařila, nebo se nic neděje | Žádný internet, nebo špatný čas na zařízení | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/#check-4) |
| Nelze se připojit ke službě licencí | Služba UAVcast-Pro na pozadí neběží | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/#check-5) |
| Stav licence: Vypršela | Časově omezená licence skončila | [Kontrola 6](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/#check-6) |

## Kontrola 1: Samotný klíč

1. Zkopírujte klíč z e-mailu s objednávkou nebo z vašeho účtu na [uavmatrix.com](https://uavmatrix.com/) a vložte ho do pole **Licenční klíč**. Ručně přepsaný klíč je nejčastější zdroj chyb.
2. Ujistěte se, že před klíčem ani za ním nejsou mezery.
3. Stiskněte **Ověřit**.

## Kontrola 2: Uvolněte místo pro zařízení

Každá licence povoluje pevný počet zařízení (**Povolená zařízení**). Pokud je **Zbývající zařízení** 0, aktivace selže s hláškou **Dosažen maximální počet aktivací. Nejprve deaktivujte jiné zařízení, nebo si licenci upgradujte.**

1. Na libovolném zařízení, kde je licence aktivní, otevřete **Aplikace → Správa licencí → Aktivovaná zařízení**.
2. Najděte zařízení, které už nepoužíváte, a stiskněte **Zrušit registraci**. Místo se uvolní hned.
3. Aktivujte nové zařízení.

Pokud se nedostanete k žádnému aktivovanému zařízení, napište na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s licenčním klíčem a místo vám uvolní. Další místa získáte koupí dalších zařízení pro licenci na [uavmatrix.com](https://uavmatrix.com/).

## Kontrola 3: Vyměnili jste SD kartu nebo desku

Licence je vázaná na hardware, včetně úložiště. Nová SD karta, nový SSD nebo nová deska se počítá jako nové zařízení a zabere nové místo. Starý záznam zrušte v **Aktivovaná zařízení** buď před přesunem, nebo po něm, jako v kontrole 2. **Licence je na tomto zařízení již aktivována** není chyba: klíč už zde aktivní byl.

## Kontrola 4: Internetový přístup a čas

Aktivace se připojuje k licenčnímu serveru UAVmatrix přes HTTPS (port 443), takže zařízení musí mít v tu chvíli funkční internet.

1. Na zařízení spusťte `curl -I https://uavmatrix.com`. Měli byste dostat odpověď HTTP, ne časový limit.
2. Pokud používáte mobilní modem, ověřte, že má skutečně internet: [Modem 4G je připojen, ale bez internetu](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/).
3. Zkontrolujte datum příkazem `date`. Zařízení se špatnými hodinami neotevře spojení HTTPS. Desky bez hodin reálného času nastaví čas z internetu až po startu, takže po spuštění počkejte minutu a zkuste to znovu.

## Kontrola 5: Nelze se připojit ke službě licencí

Tato zpráva znamená, že webové rozhraní nedosáhne na vlastní službu UAVcast-Pro na pozadí, ne na internet. Restartujte ji a zkuste to znovu:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Pokud nezůstane ve stavu **active (running)**, [sbírejte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Správa licencí**.

## Kontrola 6: Vypršelá licence

Podrobnosti licence zobrazují **Stav licence:** a **Datum vypršení platnosti:**. Vypršelou licenci je nutné prodloužit na [uavmatrix.com](https://uavmatrix.com/).

> **64bitový operační systém**
>
> UAVcast-Pro v6 běží jen na 64bitovém systému. Pokud jste se dostali až sem, systém je v pořádku. Na 32bitovém systému instalátor už dřív skončí s hláškou *No installation candidate*.

## Pořád se nedaří?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Správa licencí**. Obsahují kód odpovědi licenčního serveru, například `code 550` pro žádná volná místa. Pošlete je spolu s prvními a posledními čtyřmi znaky svého klíče na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Používáte aplikaci Fleet Manager? Licence, která se aktivuje v pořádku, může být přesto odmítnuta při párování. Viz [Párovací kód je neplatný nebo vypršel](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/).

Související: [Aktivace licence](https://docs.uavmatrix.com/cs/get-started/license-activation/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/
