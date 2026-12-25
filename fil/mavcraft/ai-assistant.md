# AI assistant

> Paano gumagana ang opsyonal na MavCraft GCS AI assistant: mga sagot kung paano gawin ang isang bagay, may link sa tamang page, pag-diagnose ng pag-arm at pag-crash gamit ang flight log, parameter, flight mode at draft ng mission, sarili mong API key, at bakit hindi ito nagpapadala ng kahit ano sa flight controller.

Sumasagot ang AI assistant sa mga tanong tungkol sa MavCraft GCS at sa iyong sasakyan, sa simpleng wika. Itanong ang “paano ko gagawing magpalit ng flight mode ang joystick button?”, “itakda ang serial0 baud sa 57600”, “bakit ayaw mag-arm?”, “bakit nag-crash ito sa huling flight?” o “i-survey ang field sa mapa sa 60 m”. Hahanapin nito ang sagot, babasahin ang kalusugan ng sasakyan at ang flight log, ituturo ka sa tamang page gamit ang button, at magmumungkahi ng pagbabago o gagawa ng draft ng mission.

Naka-**off** bilang default ang assistant. Ikaw ang magbubukas nito, pipili ng AI provider, at maglalagay ng sarili mong API key. Walang ipinapadala sa provider habang naka-off ito.

> **Hindi ito nagpapadala ng command sa flight controller**
>
> Puwede lang magbasa at magmungkahi ang assistant. Ang iminumungkahing pagbabago ng parameter ay mapupunta sa Params page bilang unsaved edit, at makakarating lang ito sa sasakyan kapag **ikaw** ang pumindot ng **Isulat** doon, gaya ng pagbabagong ikaw mismo ang nag-type. Ang na-draft na mission ay mapupunta sa Plan view bilang unsaved edits, at makakarating lang ito sa sasakyan kapag **ikaw** ang pumindot ng **Isulat** doon. Hindi kayang mag-arm ng assistant, magpalit ng mode, magsulat ng parameter, mag-upload ng mission, o magpadala ng kahit anong ibang command.

![Ang AI assistant drawer na nagmumungkahi ng bagong halaga ng SERIAL0_BAUD sa Fly view](https://docs.uavmatrix.com/fil/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Paano ito i-on

1. Buksan ang **Assistant** drawer: ang sparkle tab sa ibabang dulo ng kanang gilid ng Fly view. Hangga’t walang naka-save na key, sa tab na **Settings** ito magbubukas. (May button din ang **App** › **AI assistant** na dadalhin ka roon.)

2. Pumili ng **Provider**:

   - **Anthropic** para sa mga Claude model. Gumawa ng key sa [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** para sa mga GPT model. Gumawa ng key sa [platform.openai.com](https://platform.openai.com/api-keys).
   - **Sariling server** para sa anumang OpenAI-compatible na server, gaya ng Ollama, LM Studio o vLLM, sa iyong computer o network.

3. Tingnan ang **Modelo**. Naglalagay ang MavCraft ng default para sa bawat provider. Nilo-load ng **Subukan ang koneksyon** ang mga model na magagamit ng iyong key, para makapili ka ng iba mula sa listahan.

4. I-paste ang iyong **API key** at pindutin ang **I-save ang key**. Kapag na-save ang key, bubuksan nito ang **Assistant**. Madalas hindi kailangan ng local server ng key: itakda ang **Assistant** sa **On** nang ikaw mismo.

5. Para sa **Sariling server**, ilagay ang **URL ng server**, halimbawa `http://localhost:11434/v1` para sa Ollama.

6. Pindutin ang **Subukan ang koneksyon** para tingnan kung gumagana ang key at URL.

Kapag na-save na ang key, lilipat ang drawer sa **Chat** na tab, at puwede ka nang magtanong. Magpalipat-lipat sa **Chat** at **Settings** sa itaas ng drawer anumang oras. Pindutin ang **Ctrl+K** (**Cmd+K** sa macOS) at i-type ang "assistant" o "api key" para buksan ito kahit saan.

![Ang tab na Settings ng Assistant drawer, na may safety note sa itaas](https://docs.uavmatrix.com/fil/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Ang iyong API key

Sa iyo ang key, at sisingilin ka ng provider para sa mga tanong mo. Itinatago ng MavCraft ang key sa system keychain mo: Windows Credential Manager, ang macOS Keychain o ang Linux Secret Service. Kapag walang available na keychain, mananatili lang ang key hanggang isara mo ang MavCraft, at sinasabi ito ng settings. Pindutin ang **Alisin ang key** (ang **×** sa tabi nito) para burahin ito.

Ipinapadala lang ang key sa provider na pinili mo, at tuwing magtatanong ka lang.

## Magtanong

I-type sa kahon sa ibaba ng drawer at pindutin ang **Enter**. Ang **Shift+Enter** ay nagdaragdag ng bagong linya. Magandang simula ang mga halimbawa sa ilalim ng walang lamang usapan.

Habang gumagana, tumitingin ang assistant sa MavCraft: bawat page, drawer, gadget at Plan tool at kung paano ginagamit ang bawat isa, ang sariling flight mode ng sasakyan mo, mga pangalan ng parameter at dokumentasyon nito, mga serial port, mga kamakailang mensahe ng sasakyan, at kung saan nakalagay ang bawat setting. Sa ilalim ng bawat sagot, nakalista sa **Tiningnan** ang mga tiningnan nito. Pindutin ang **Ihinto** para kanselahin, at ang **Bagong usapan** para magsimulang muli.

Sumasagot ang assistant sa wikang isinulat mo. Alam nito ang mga pangalan ng parameter ng ArduPilot at PX4, kasama ang mga pinalitan ng pangalan sa ArduPilot 4.7, at ang mga parameter na kilala ng MavCraft sa ACFLY flight controller.

### Paano ko...?

Kapag nagtanong ka kung nasaan ang isang bagay o paano ito gagawin, ibibigay ng sagot ang daan at mga hakbang, halimbawa **Setup › Radyo › Joystick** at kung paano bigyan ng aksyong **Mode** ang isang button. Ang button sa ilalim ng sagot, gaya ng **Buksan ang Setup › Radyo › Joystick**, ang magdadala sa iyo roon.

### Mga flight mode

Magkakaiba ang mga mode sa bawat autopilot: may **Loiter** ang ArduPilot at, sa mga eroplano, **Cruise**, habang ang PX4 at ACFLY ay may **Position**. Binabasa ng assistant ang sariling listahan ng mga mode ng sasakyan mo. Kapag humingi ka ng mode na wala sa sasakyan mo, gaya ng Cruise sa multicopter, sasabihin nitong wala ito at ipapangalan ang pinakamalapit sa mga mode nito.

## Mga iminumungkahing pagbabago

Kapag pagbabago ang sagot, ipinapakita ito ng assistant bilang card na may markang **Iminumungkahing pagbabago · hindi ipinadala**:

- ang parameter, ang kasalukuyang halaga nito at ang iminumungkahing halaga, kasama ang kahulugan ng bawat isa
- ang unit, at **Kailangan ng reboot** kapag gagamitin lang ng sasakyan ang bagong halaga pagkatapos ng reboot
- kung bakit ito iminumungkahi
- mga babala kapag mahalaga: naka-arm ang sasakyan, ang halaga ay resulta ng calibration, ang port ay USB port, o papatayin ng pagbabago ang MAVLink sa port na dinadaanan ng koneksyon mo

Sinusuri ng MavCraft ang bawat mungkahi bago nito ipakita ang card. Dapat umiiral ang parameter sa sasakyan mo at hindi ito read-only, at ang halaga ay dapat nasa saklaw at isa sa mga pinapayagang opsyon. Halimbawa, walang 57000 baud rate ang ArduPilot, kaya 57600 ang iminumungkahi ng assistant (naka-store bilang `57`) at sinasabi nito kung bakit.

### Suriin at isulat

Pindutin ang **Suriin sa Params** sa card. Bubuksan ng MavCraft ang Params page na naka-filter sa parameter, kasama ang iminumungkahing halaga bilang unsaved edit na may markang **mula sa assistant**.

![Ang Params page na may iminumungkahing halaga na nakalagay bilang unsaved edit, may markang mula sa assistant, at ang button na Isulat](https://docs.uavmatrix.com/fil/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Suriin ang halaga, saka pindutin ang **Isulat** para ipadala ito sa sasakyan. Pindutin ang **×** sa halaga para itapon ito. Walang naisusulat hangga’t hindi mo pinipindot ang **Isulat**. Ang **Huwag pansinin** sa card ay binabalewala ang mungkahi.

### Mga setting ng MavCraft

May mga hiling na tungkol mismo sa MavCraft, hindi sa sasakyan: “ilipat ang mga alarm sa itaas ng window”, “ipakita ang altitude sa feet”, “satellite map”, “palakihin ang text”. Kilala ng assistant ang mga setting ng MavCraft, ang kasalukuyang halaga ng mga ito, at ang bawat pagpipilian ayon sa pangalang ipinapakita ng app. Binabago nito ang mga ito para sa iyo sa computer na ito:

- Ang mga karaniwang setting (posisyon at laki ng pop-up, unit, tema, wika, laki ng interface, map, video, default sa pagpaplano at iba pa) ay agad na nagbabago. Ipinapakita ng card ang **Binago**, may **I-undo** para ibalik ito, at **Ipakita** para buksan ang drawer sa setting na iyon.
- Ang mga setting na nagpapasya kung makakakita o makakarinig ka ng babala (spoken alert, warning tone, aling pop-up ang lumalabas, at antas ng babala sa baterya at link) ay naghihintay sa iyo: ipinapakita ng card ang **Ilapat**, at walang magbabago hangga’t hindi mo ito pinipindot. Gumagana rin dito ang **I-undo**.

Ang mga setting na hindi nito mababago, gaya ng map key o connection address, ay may button na nagbubukas ng drawer kung nasaan ang setting at tumuturo rito. Walang sa mga setting na ito ang umaabot sa sasakyan.

## I-diagnose ang mga problema

Itanong sa assistant kung ano ang nagkamali, halimbawa:

- “Bakit ayaw mag-arm?”
- “Bakit nag-crash sa huling flight?”
- “Bakit napunta sa RTL?”
- “Masyado bang mataas ang vibration sa huling flight ko?”
- “Paikot-ikot ito sa Loiter, ano ang dapat kong tingnan?”

Sumasagot ang assistant base sa ebidensya, hindi sa hula. Binabanggit nito ang mga oras, halaga at mensaheng nakita, ipinapaliwanag ang ibig sabihin ng mga ito, at nagmumungkahi ng susunod na hakbang na may button papunta sa tamang page. Kapag hindi sapat ang ebidensya, sinasabi nito iyon at sinasabi kung ano ang dapat tingnan.

### Ano ang tinitingnan nito

- **Kalusugan ng sasakyan:** ang parehong arming at sensor check gaya ng Preflight list at ng top bar, kasama ang pinakabagong PreArm message, para sa bawat nakakonektang sasakyan.
- **Flight log:** ang mga `.bin` at `.ulg` na log sa **Mga log** page, at ang log na bukas sa **Log review**. Binabasa muna nito ang buod ng flight (mga mode, error, failsafe, event, vibration, baterya, GPS, EKF, motor output, at kung paano natapos ang flight), saka tinitingnan nang mas malapitan ang sandaling mahalaga, halimbawa ang mga segundo bago mag-crash. Ang `.tlog` na telemetry log ay naglalaman lang ng ipinadala sa link, kaya maaaring kaunti ang masabi nito.
- **Ang app log:** ang pinakabagong log ng MavCraft mismo, para sa mga problema sa link, video at koneksyon.
- **Mga binagong parameter:** ang mga parameter na iba sa kanilang default, na may hiwalay na pagtatago sa mga calibration value.
- **Isang gabay sa pag-troubleshoot** para sa karaniwang problema (arming, compass, GPS, EKF, vibration, crash, failsafe, baterya, power, motor, tuning, radyo, link, video, mission), kasama ang mga parameter at page na nag-aayos nito.

Para mabasa nito ang log ng flight na nasa sasakyan pa, i-download muna ito: buksan ang **Mga log**, saka ang **Nasa sasakyan**, at i-download ang flight. Sa computer na ito lang binabasa ng assistant ang mga log.

Hindi kailanman ipinapadala sa provider ang posisyon (latitude at longitude) mula sa log. Mga event, error, at reading gaya ng height, bilis, attitude, vibration at baterya lang ang natatanggap nito.

## Gumawa ng draft ng mission

Humingi ng waypoint o survey, halimbawa:

- “I-survey ang field sa mapa sa 60 m”
- “Magdagdag ng 6 na waypoint sa 40 m na bilog sa paligid ng home”
- “Lumipad sa corridor sa kahabaan ng kalsadang ito, 50 m ang lapad”

Hindi nakikita ng assistant ang mapa. Inilalagay nito ang mission kung saan nakasentro ang mapa ng Plan view (o sa paligid ng home, o sa mga coordinate na ibibigay mo), at ginagawa ang mga survey gamit ang parehong survey tool ng Plan view. Ipinapakita ng card na may markang **Naka-draft na mission · hindi ipinadala** ang bilang ng row, distansya, oras ng lipad, taas at larawan, at nagbababala tungkol sa airspace na papasukin ng ruta o sa mga kalapit na airport, mula sa parehong check ng Plan toolbar.

Pindutin ang **Ilagay sa Plan**. Lalabas ang mga row sa Plan view bilang unsaved edit. Maaari pang i-edit ang survey: i-drag ang mga sulok nito papunta sa totoong field, saka pindutin ang **I-update** sa survey panel. Suriin ang mission, saka pindutin ang **Isulat** para ipadala ito sa sasakyan.

## Ano ang puwede nitong basahin

Sa ilalim ng **Ano ang puwede nitong basahin** sa tab na **Settings** ng assistant, pipiliin mo kung ano ang puwedeng ibahagi ng MavCraft sa provider:

| Item | Default | Ano ang ibinabahagi |
| --- | --- | --- |
| Uri ng sasakyan, firmware at parameter | On | Mga pangalan ng parameter, mga halaga at dokumentasyon nila, mga serial port |
| Mga setting ng MavCraft GCS | On | Map, video, unit, pop-up, alert at iba pang setting ng app, kasama ang kasalukuyang halaga at kung aling drawer ang kinaroroonan ng bawat isa. Ang Off ay pipigil din sa pagbabago nito sa mga ito |
| Mga mensahe ng sasakyan, dahilan ng PreArm at kalusugan | On | Mga kamakailang status text at ang arming at sensor check, para maipaliwanag nito ang pagkabigo ng PreArm |
| Flight log at app log | On | Mga event, error at reading mula sa flight log sa computer na ito (hindi kailanman posisyon), at ang kamakailang app log ng MavCraft |
| Ang mission na ine-edit at ang lugar sa mapa | On | Mga waypoint, home at ang sentro ng mapa, para makagawa ito ng draft ng mission |
| Live telemetry at posisyon | Off | Mode, attitude, bilis, altitude, posisyon, GPS, baterya at kalidad ng link |

Nakikita lang ng assistant ang mga naka-tick. Kopya ng mga halaga ang nakukuha nito kapag nagtanong ka, hindi live na koneksyon sa sasakyan. Ang mga tanong mo at ang mga halagang ibinahagi ay mapupunta sa provider na pinili mo, ayon sa privacy terms ng provider na iyon. Sa **Sariling server**, walang lumalabas sa network mo.

## Paano pinipigilan ng MavCraft na paliparin ang drone mo

Naka-built sa MavCraft ang tuntuning hindi nagpapadala ng kahit ano ang assistant sa flight controller. Hindi ito iniiwan sa AI model:

- May dalawang uri ng tool ang assistant: mga tool na **nagbabasa** ng kopya ng estado ng MavCraft, at mga tool na **nagmumungkahi** ng pagbabago bilang card. Ang tanging puwede nitong baguhin mismo ay ang mga setting ng MavCraft sa computer na ito, isa-isang nakalista, bawat isa ay may I-undo. Walang tool na nagsusulat ng parameter, nag-a-upload ng mission, o nagpapadala ng command.
- Walang access sa vehicle link ang bahagi ng MavCraft na kausap ang AI provider.
- Nagiging unsaved edit lang sa Params page ang iminumungkahing parameter kapag pinindot mo ang **Suriin sa Params**. Kailangan pa rin ng pindot mo sa **Isulat** para maisulat ito, kasama ang parehong check gaya ng anumang pagbabago ng parameter. Ganoon din ang gumagana sa na-draft na mission sa Plan view.
- Awtomatikong sinusubok sa bawat release na walang code ng assistant ang makakaabot sa mga bahagi ng MavCraft na nagpapadala sa sasakyan.

Gayunman, maaaring mali ang sagot ng AI. Basahin ang bawat mungkahi bago mo ito isulat, lalo na ang para sa failsafe, serial port at calibration value, at subukan ang mga pagbabago sa lupa.

## Pag-troubleshoot

- **Walang naka-save na key:** i-paste ang key sa tab na **Settings** ng assistant at pindutin ang **I-save ang key**.
- **Tinanggihan ang key:** tingnan kung nakopya mo ang buong key at kung galing ito sa provider na pinili mo.
- **Hindi nahanap ang model:** pindutin ang **Subukan ang koneksyon** at pumili ng model mula sa listahan.
- **Na-rate limit o naubusan ng credit:** maghintay sandali, o tingnan ang billing page ng iyong provider.
- **Hindi nito mahanap ang log ko:** i-download ang flight mula sa sasakyan sa **Mga log** › **Nasa sasakyan**, o buksan ito sa **Log review**, saka itanong ulit.
- **Hindi sumasagot ang Sariling server:** tingnan ang URL ng server, kasama ang `/v1` sa dulo, at kung tumatakbo ang server at naaabot ito mula sa computer na ito.

Source: https://docs.uavmatrix.com/fil/mavcraft/ai-assistant/
