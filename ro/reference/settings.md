# Referința setărilor

> Toate setările UAVcast-Pro pe o singură pagină, cu eticheta exactă, valoarea implicită și intervalul: controler de zbor, NTRIP, stații la sol, cameră, înregistrare, modem, VPN.

Toate setările din interfața web UAVcast-Pro, grupate pe pagini, cu eticheta exact cum o afișează aplicația și valoarea implicită la o instalare nouă. Paginile care schimbă setările le aplică imediat, dacă nu este notat altfel. Paginile despre funcții explică fiecare zonă în detaliu; această pagină este pentru consultare.

## Controler de zbor → Conexiune

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Legătură activată** | Pornit | Pornește sau oprește legătura cu controlerul de zbor. |
| **Tip legătură** | **USB** | **USB** (portul USB propriu al controlerului de zbor) sau **UART / Serial** (portul TELEM pe pinii GPIO sau cu un cablu USB-serial). |
| **Port** | **Automat** | Automat găsește controlerul de zbor și îl urmărește dacă se schimbă numărul dispozitivului. **Cale personalizată…** primește un dispozitiv, de exemplu `/dev/ttyAMA0`. |
| **Rată baud** | **Automat** | Trebuie să se potrivească cu `SERIALx_BAUD` de pe controlerul de zbor. Automat încearcă 57600, 115200, 921600, 1500000, 460800, 230400 și 500000. Nu se folosește pentru USB. |

Butoane: **Detectare automată** (scanează toate porturile și vitezele și salvează rezultatul), **Conectează**, **Repornește legătura**, **Oprește**. Modificările se aplică imediat, fără repornire.

## Controler de zbor → NTRIP / RTK

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Activează clientul NTRIP** | Oprit |  |
| **Gazdă server** | gol | Numele gazdei casterului NTRIP. |
| **Port** | `2101` | Unii casteri TLS folosesc 2102 sau 443. |
| **Punct de montare** | gol | Alegeți din **Răsfoiește punctele de montare**. |
| **Folosește TLS (HTTPS)** | Oprit | Pentru casterii care cer TLS. |
| **Nume de utilizator** / **Parolă** | gol | rtk2go.com: adresa de e-mail ca nume de utilizator, fără parolă. |
| **Trimite GGA în amonte** | Pornit | Necesar pentru casterii VRS și pentru cei cu punctul de montare cel mai apropiat. |
| **Interval de trimitere (secunde)** | `10` |  |
| **Sursa poziției** | **Poziție live de la controlerul de zbor** | Sau **Poziție manuală fixă** (**Latitudine**, **Longitudine**, **Altitudine (m)**), folosită și ca rezervă înainte de prima fixare GPS. |

## Controler de zbor → Injectori

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Tip de intrare** |  | **HTTP**, **UDP** sau **Serial**. Nu poate fi schimbat după creare. |
| **sysid MAVLink** | `1` | La fel ca la controlerul de zbor. |
| **compid MAVLink** | `194` | Sarcină utilă a utilizatorului. |
| **Prefix nume** | gol | Până la 8 caractere ASCII, puse înaintea fiecărui nume de semnal. |
| **Limită de frecvență (Hz per semnal)** |  | Numărul maxim de eșantioane pe secundă, pe nume de semnal. |
| **Protocol** (UDP, Serial) |  | **Key=Value (pe linii)** sau **JSON** (`{name, value}`). |
| **Port** / **Adresă de legare** (UDP) |  | Alegeți un port liber, de exemplu 14600. `0.0.0.0` = toate interfețele, `127.0.0.1` = doar local. |
| **Cale dispozitiv** / **Rată baud** (Serial) |  | De exemplu `/dev/ttyUSB0`; rata baud trebuie să se potrivească cu emițătorul. |

## Stații la sol

Un card pentru fiecare destinație.

| Setare | Implicit la o destinație nouă | Valori și observații |
| --- | --- | --- |
| **Nume** | gol | Până la 50 de caractere. |
| **IP sau gazdă de destinație** | gol | O adresă IPv4. Trebuie completată înainte de a putea porni video-ul sau telemetria. |
| **Port de telemetrie** | `14550` | 1–65535. |
| **Port video** | `5600` | 1–65535. |
| **Port video (Camera 2)** | gol (= Port video + 1) | Apare doar când **Flux dublu** este pornit. |
| **Activează punctul final** | Pornit | Oprit oprește tot ce merge către această destinație: telemetrie, video și audio. |
| **Activează video-ul** | **Oprit** |  |
| **Activează telemetria** | **Oprit** |  |
| **Doar citire** | Oprit | Stația la sol primește telemetria, dar nu poate schimba nimic la vehicul. Asta se aplică din UAVcast-Pro 6.5.3; în versiunile mai vechi, Doar citire nu blochează scrierea parametrilor. |

## Cameră → Setările camerei

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Activezi camera?** | Da |  |
| **Selectează camera** | Camera Raspberry Pi | Camerele CSI și USB detectate. |
| **Rezoluție** | 640×480 | Sunt oferite doar dimensiunile pe care le suportă camera. |
| **Alege FPS** | **Auto** | Camera negociază. |
| **Rata de biți:** | `0` (auto) | 0–10000 kbps. |
| **Rata de recuperare a fluxului** | **Auto** | Intervalul cadrelor cheie. Auto = un cadru cheie pe secundă. Nivelurile mai rapide se recuperează mai repede după pierderi de pachete, dar folosesc mai multă lățime de bandă. |
| **Rotație:** / **Setări de inversare** | 0°, fără inversare | **Inversare orizontală**, **Inversare verticală**. |
| **Activezi previzualizarea în direct?** | Da | Previzualizare pe această pagină și pe Harta zborului. |
| **Pipeline personalizat** | pipeline de test | Înlocuiește destinațiile de stații la sol. Omiteți prefixul `gst-launch-1.0`. |
| **Activează comutarea camerei pe canal RC** | Oprit |  |
| **Canal RC** | 7 | PWM < 1500 = Camera 1, PWM > 1500 = Camera 2. |
| **Potrivește rezoluția Camerei 1** | Oprit | Camera 2 captează la rezoluția camerei 1. |
| **Flux dublu** | Oprit | Transmite ambele camere în același timp. |
| **Audio** | Oprit | Sunet de la un microfon, în previzualizare. |
| **Dispozitiv audio** | **Auto (microfonul camerei, dacă există)** | Sau un dispozitiv de captură ori **Ton de test (fără microfon)**. |
| **Format** (audio) | **Opus** | Sau [AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac), pentru servere de streaming și playere fără suport Opus. Necesită versiunea v6.6.5 sau mai nouă. |
| **Rata de biți** (audio) | 64 kbps |  |
| **Trimite sunetul către stațiile de sol** | Oprit | RTP (Opus sau AAC) către fiecare destinație video, pe Port video + 2. |

## Cameră → Înregistrări → Setări

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Locația stocării** | **Stocare internă** | O unitate USB sau un SSD, ori **Sau alt dosar**. |
| **Păstrează liber** | 2 GB | 0.5–1000 GB. |
| **Șterge cele mai vechi înregistrări când spațiul se termină** | Pornit | Oprit = înregistrarea se oprește când discul este plin. |
| **Șterge înregistrările mai vechi de** | 0 zile | 0 le păstrează până când este nevoie de spațiu. |
| **Înregistrează automat când este armată** | Pornit |  |
| **Înregistrează camera 1** / **Înregistrează camera 2** | Pornit / Pornit | Camera 2 doar cu flux dublu. |
| **Lungimea fișierului** | 1 min | 1–30 minute per fișier. |
| **Înregistrează telemetria** | **Când este armată** | **Mereu, cât timp este conectată** sau **Oprit**. |

## Modem

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Activezi modemul celular?** | Da |  |
| **Tip modem** | **Tradițional (PPP)** | Sau **HiLink**. |
| **Access Point Name (opțional)** | gol (**Automat**) | Lăsați gol ca APN-ul să fie detectat automat. |
| **Nume de utilizator (opțional)** / **Parolă (opțional)** | gol | Majoritatea operatorilor nu cer niciuna. |
| **Cod PIN (opțional)** | gol | PIN-ul SIM-ului, dacă PIN-ul nu este dezactivat. |

## Rețea privată virtuală (VPN)

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Activează VPN** | Nu |  |
| **Servicii** | **ZeroTier** | **ZeroTier** sau **Tailscale**. |
| **ID rețea** (ZeroTier) | gol | Din propriul controler ZeroTier. |
| **Cheie de autentificare** / **Nume gazdă (opțional)** (Tailscale) | gol | Sau autentificați-vă cu **Autentificare web**, ori din fila **Fleet Manager**, după asociere. |

## DNS dinamic

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Activezi DNS dinamic?** | Nu |  |
| **Sistem DNS** | `noip` | `generic` (cu **URL DNS**), `noip`, `dyndns`, `duck`. |
| Nume de utilizator, **Parolă**, **Alias** | gol | De la furnizorul dvs. de DNS. |

## Rețele

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Prioritate rețea** | rutarea sistemului | **Prioritate WiFi (mod interior)**, **Prioritate modem (mod exterior)** sau **Auto (implicit de sistem)**. |

## Gestionarea flotei

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Numele dispozitivului** | gol | Afișat în Fleet Manager. Fără el, se folosește numele gazdei. |

## Utilizatori

| Setare | Valori și observații |
| --- | --- |
| **Rol** | **Administrator - acces complet** sau **Doar citire - doar vizualizare**. Primul utilizator trebuie să fie administrator. |

## Aplicație

| Setare | Implicit | Valori și observații |
| --- | --- | --- |
| **Port server** | `80` | 80 sau mai mare. **Trimite și repornește serverul** aplică setarea; adresa devine `http://<device>:<port>/`. |
| **Limbă** | Limba browserului | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Temă întunecată** |  |  |
| **Jurnalizare**: listă de jurnale / interval de timp | **Toate jurnalele** / **Ultimele 2 ore** | Vezi [Colectarea jurnalelor](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/). |

**Bază de date** oferă **Fă backup bazei de date**, **Restaurează baza de date** (un fișier `.db`) și **Resetează baza de date**, care șterge toate setările.

Source: https://docs.uavmatrix.com/ro/reference/settings/
