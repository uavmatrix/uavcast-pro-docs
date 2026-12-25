# Licenca programa UAVcast-Pro se ne aktivira

> Rešite greške Licencni ključ nije ispravan, Dostignut je maksimalan broj aktivacija i Aktivacija licence nije uspela u programu UAVcast-Pro: ključ, internet, slobodna mesta i zamenjen hardver.

Ključ unosite pod **Aplikacija → Upravljanje licencama**, pritisnete **Potvrdi** i dobijete grešku umesto poruke **Licenca je uspešno aktivirana**. Dok licenca nije aktivna na ovom uređaju, svaka stranica vas vraća na stranicu **Aplikacija**.

> Za aktivaciju drona potrebna vam je licenca za UAVcast-Pro. Kupite je u UAVmatrix prodavnici.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/sr-Latn/checkout) · [Pogledajte pakete i cene](https://uavmatrix.com/sr-Latn/products)

![Stranica Aplikacija, Upravljanje licencama sa poljem za licencni ključ, detaljima licence i tabelom Aktivirani uređaji](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikacija → Upravljanje licencama na aktiviranom uređaju: detalji licence i tabela Aktivirani uređaji, sa ovim uređajem označenim kao Trenutni.*

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Licencni ključ nije ispravan, ili je format ključa pogrešan | Greška pri kucanju, dodatni razmaci ili ključ za drugi proizvod | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/#check-1) |
| Dostignut je maksimalan broj aktivacija | Sva mesta za uređaje na ključu su zauzeta | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/#check-2) |
| Radilo je ranije, a traži ponovo posle nove SD kartice ili nove ploče | Uređaj se računa kao novi uređaj | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/#check-3) |
| Aktivacija licence nije uspela, ili se ništa ne dešava | Nema interneta ili pogrešno vreme na uređaju | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/#check-4) |
| Ne može da se poveže sa servisom licenci | Pozadinski servis UAVcast-Pro nije pokrenut | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/#check-5) |
| Status licence: Istekla | Licenca na ograničeno vreme je istekla | [Provera 6](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/#check-6) |

## Provera 1: Sam ključ

1. Kopirajte ključ iz e-poruke o porudžbini ili sa svog naloga na [uavmatrix.com](https://uavmatrix.com/) i nalepite ga u polje **Licencni ključ**. Ručno kucanje je najčešći izvor grešaka.
2. Proverite da nema razmaka ispred ili iza ključa.
3. Pritisnite **Potvrdi**.

## Provera 2: Oslobodite mesto za uređaj

Svaka licenca dozvoljava određen broj uređaja (**Dozvoljeni uređaji**). Kad je **Preostali uređaji** 0, aktivacija ne uspeva uz poruku **Dostignut je maksimalan broj aktivacija. Prvo deaktivirajte drugi uređaj ili nadogradite licencu.**

1. Na bilo kom uređaju na kojem je licenca aktivna, otvorite **Aplikacija → Upravljanje licencama → Aktivirani uređaji**.
2. Pronađite uređaj koji više ne koristite i pritisnite **Poništi registraciju**. Mesto se odmah oslobađa.
3. Aktivirajte novi uređaj.

Ako ne možete da dođete ni do jednog aktiviranog uređaja, javite se na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sa licencnim ključem, pa mogu da oslobode mesto. Da dodate mesta, kupite više uređaja za licencu na [uavmatrix.com](https://uavmatrix.com/).

## Provera 3: Zamenili ste SD karticu ili ploču

Licenca je vezana za hardver, uključujući uređaj za skladištenje. Nova SD kartica, novi SSD ili nova ploča računaju se kao novi uređaj i zauzimaju novo mesto. Poništite staru stavku u **Aktivirani uređaji** pre ili posle prelaska, kao u proveri 2. **Licenca je već aktivirana na ovom uređaju** nije greška: ključ je već bio aktivan ovde.

## Provera 4: Pristup internetu i vreme

Aktivacija se povezuje sa UAVmatrix serverom za licence preko HTTPS-a (port 443), pa uređaj u tom trenutku mora da ima ispravan internet.

1. Na uređaju pokrenite `curl -I https://uavmatrix.com`. Trebalo bi da dobijete HTTP odgovor, a ne isteklo vreme čekanja.
2. Ako koristite mobilni modem, proverite da zaista ima internet: [Modem je povezan, nema interneta](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/).
3. Proverite datum komandom `date`. Uređaj sa pogrešnim satom ne može da otvori HTTPS veze. Ploče bez sata realnog vremena postavljaju vreme sa interneta posle pokretanja, pa sačekajte minut posle pokretanja i pokušajte ponovo.

## Provera 5: Ne može da se poveže sa servisom licenci

Ova poruka znači da veb-interfejs ne može da dođe do pozadinskog servisa UAVcast-Pro, a ne do interneta. Ponovo ga pokrenite i probajte ponovo:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Ako ne ostane u stanju **active (running)**, [prikupite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **Upravljanje licencama**.

## Provera 6: Istekla licenca

Detalji licence prikazuju **Status licence:** i **Datum isteka:**. Isteklu licencu treba obnoviti na [uavmatrix.com](https://uavmatrix.com/).

> **64-bitni operativni sistem**
>
> UAVcast-Pro v6 radi samo na 64-bitnom OS-u. Ako ste stigli dovde, OS je u redu. Na 32-bitnom OS-u instalater se već zaustavlja sa *No installation candidate*.

## Još uvek ne radi?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **Upravljanje licencama**. Oni sadrže kod odgovora sa servera za licence, na primer `code 550` za nedostatak slobodnih mesta. Pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** zajedno sa prva četiri i poslednja četiri znaka vašeg ključa.

Koristite aplikaciju Fleet Manager? Licenca koja se aktivira bez problema može ipak biti odbijena pri uparivanju. Pogledajte [Kod za uparivanje nije ispravan ili je istekao](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/).

Srodno: [Aktivirajte licencu](https://docs.uavmatrix.com/sr/get-started/license-activation/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/
