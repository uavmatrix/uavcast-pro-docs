# Licenca UAVcast-Pro se ne aktivira

> Riješite Neispravan ključ licence, Dosegnut je najveći broj aktivacija i Aktivacija licence nije uspjela u UAVcast-Pro: ključ, internet, slobodna mjesta i zamijenjeni hardver.

Ključ unesete pod **Aplikacija → Upravljanje licencama**, pritisnete gumb **Provjeri** i dobijete grešku umjesto poruke **Licenca je uspješno aktivirana**. Dok na ovom uređaju nije aktivna licenca, svaka stranica vraća vas na **Aplikacija**.

> Za aktivaciju drona treba vam licenca UAVcast-Pro. Kupite je u trgovini UAVmatrix.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/hr/checkout) · [Pogledajte pakete i cijene](https://uavmatrix.com/hr/products)

![Stranica Aplikacija, Upravljanje licencama s poljem za ključ licence, Pojedinostima licence i tablicom Aktivirani uređaji](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikacija → Upravljanje licencama na aktiviranom uređaju: Pojedinosti licence i tablica Aktivirani uređaji, s ovim uređajem označenim kao Trenutni.*

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Invalid license key, ili Invalid license key format | Tipkarska greška, višak razmaka ili ključ za drugi proizvod | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/#check-1) |
| Maximum activations reached | Sva mjesta za uređaje na ključu su zauzeta | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/#check-2) |
| Radilo je ranije, a sad traži ponovno nakon nove SD kartice ili nove ploče | Uređaj se broji kao novi uređaj | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/#check-3) |
| License activation failed, ili se ništa ne događa | Nema interneta ili kriv sat na uređaju | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/#check-4) |
| Ne može se spojiti na servis licenci | Pozadinska usluga UAVcast-Pro nije pokrenuta | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/#check-5) |
| Status licence: Istekla | Licenca s ograničenim trajanjem je istekla | [Provjera 6](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/#check-6) |

## Provjera 1: Sam ključ

1. Kopirajte ključ iz e-poruke s narudžbom ili sa svog računa na [uavmatrix.com](https://uavmatrix.com/) i zalijepite ga u polje **Ključ licence**. Ručno upisivanje je najčešći izvor grešaka.
2. Provjerite da nema razmaka prije ili poslije ključa.
3. Pritisnite gumb **Provjeri**.

## Provjera 2: Oslobodite mjesto za uređaj

Svaka licenca dopušta određeni broj uređaja (**Dopušteni uređaji**). Kad je **Preostali uređaji** 0, aktivacija ne uspijeva s porukom **Dosegnut je najveći broj aktivacija. Najprije deaktivirajte drugi uređaj ili nadogradite licencu.**

1. Na bilo kojem uređaju na kojem je licenca aktivna otvorite **Aplikacija → Upravljanje licencama → Aktivirani uređaji**.
2. Pronađite uređaj koji više ne koristite i pritisnite **Odjavi registraciju**. Mjesto se odmah oslobađa.
3. Aktivirajte novi uređaj.

Ako ne možete doći do nijednog aktiviranog uređaja, javite se na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s ključem licence i oni mogu osloboditi mjesto. Za dodatna mjesta kupite više uređaja za licencu na [uavmatrix.com](https://uavmatrix.com/).

## Provjera 3: Zamijenili ste SD karticu ili ploču

Licenca je vezana uz hardver, uključujući uređaj za pohranu. Nova SD kartica, novi SSD ili nova ploča broje se kao novi uređaj i zauzimaju novo mjesto. Stari unos odjavite pod **Aktivirani uređaji** prije ili nakon što ga premjestite, kao u provjeri 2. **Licenca je već aktivirana na ovom uređaju** nije greška: ključ je ovdje već bio aktivan.

## Provjera 4: Pristup internetu i vrijeme

Aktivacija se spaja na licencijski poslužitelj tvrtke UAVmatrix preko HTTPS-a (port 443), pa uređaj u tom trenutku treba raditi s internetom.

1. Na uređaju pokrenite `curl -I https://uavmatrix.com`. Trebali biste dobiti HTTP odgovor, a ne istek vremena.
2. Ako koristite mobilni modem, provjerite ima li zaista internet: [Modem spojen, bez interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/).
3. Provjerite datum naredbom `date`. Uređaj s krivim satom ne može otvarati HTTPS veze. Ploče bez sata stvarnog vremena postavljaju vrijeme s interneta nakon pokretanja, pa pričekajte minutu nakon pokretanja i pokušajte ponovno.

## Provjera 5: Ne može se spojiti na servis licenci

Ova poruka znači da web sučelje ne može doći do pozadinske usluge UAVcast-Pro, a ne do interneta. Ponovno je pokrenite i pokušajte opet:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Ako ne ostane **active (running)**, [prikupite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **Upravljanje licencama**.

## Provjera 6: Istekla licenca

Pojedinosti licence prikazuju **Status licence:** i **Datum isteka:**. Istekla licenca mora se obnoviti na [uavmatrix.com](https://uavmatrix.com/).

> **64-bitni operacijski sustav**
>
> UAVcast-Pro v6 radi samo na 64-bitnom OS-u. Ako ste stigli dovde, OS je u redu; na 32-bitnom OS-u instalacijski program već se zaustavlja s *No installation candidate*.

## Još uvijek ne uspijeva?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **Upravljanje licencama**. Sadrže kod odgovora licencijskog poslužitelja, na primjer `code 550` za nedostatak slobodnih mjesta. Pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** zajedno s prva i zadnja četiri znaka svog ključa.

Koristite Fleet Manager? Licenca koja se dobro aktivira može ipak biti odbijena pri uparivanju. Pogledajte [Kod za uparivanje nije valjan ili je istekao](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/).

Povezano: [Aktivirajte licencu](https://docs.uavmatrix.com/hr/get-started/license-activation/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/
