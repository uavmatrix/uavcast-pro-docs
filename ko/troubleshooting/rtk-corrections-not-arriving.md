# NTRIP RTK 보정 데이터가 도착하지 않을 때

> NTRIP이 연결 중에서 멈추거나, RTCM이 전달되지 않거나, RTK Fixed가 되지 않나요? 캐스터 호스트, 포트, 마운트포인트, 자격 증명, GGA 상향 전송, GPS 수신기를 확인하세요.

**비행 컨트롤러 → NTRIP / RTK**에서 상태가 **보정 데이터 전송 중**에 이르지 못하거나, **전달된 RTCM 메시지**가 계속 0이거나, 보정 데이터는 들어오는데 비행 컨트롤러가 **3D 고정**이나 **RTK float**를 넘지 못합니다.

이 경로에는 연결 고리가 네 개 있습니다: 인터넷 → 캐스터 → UAVcast-Pro → 비행 컨트롤러 → GPS 수신기. 처음으로 끊어지는 고리를 찾으세요.

![NTRIP / RTK 탭의 상태 패널, 카운터, 캐스터 응답 줄과 GPS 품질 카드](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*캐스터가 설정되지 않은 장치의 비행 컨트롤러 → NTRIP / RTK: 상태는 사용 안 함, 카운터는 0, 캐스터 응답은 비어 있습니다. 정상이라면 보정 데이터 전송 중, 캐스터 응답 200, 계속 올라가는 카운터가 보여야 합니다.*

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 상태가 연결 중 또는 오류이며 캐스터 응답 없음 | 호스트나 포트가 잘못됐거나, TLS 설정이 맞지 않거나, 인터넷 없음 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| 캐스터 응답 401 Unauthorized | 사용자 이름, 비밀번호 또는 마운트포인트가 잘못됨 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| 로그에 "caster returned sourcetable"이 나옴 | 마운트포인트 이름이 잘못됨 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| 연결됐지만 RTCM 데이터가 없고 몇 초마다 다시 연결됨 | 캐스터가 먼저 GGA 위치를 요구함 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM은 전달되지만 고정 상태가 3D 고정에 머묾 | 비행 컨트롤러 링크가 끊겼거나, 수신기가 RTK를 지원하지 않음 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float에 머물고 RTK Fixed가 되지 않음 | 하늘 시야, 기준국과의 거리, 또는 시간 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## 점검 1: 캐스터에 도달하기

1. **캐스터 호스트**와 **포트**를 확인하세요. 대부분의 공개 캐스터는 포트 `2101`의 일반 TCP를 씁니다.
2. **TLS 사용 (HTTPS)** 설정이 캐스터와 맞아야 합니다. 상용 캐스터(Trimble, Hexagon, Topcon 등)는 TLS가 필요한 경우가 많으며, 보통 포트 2101을 그대로 쓰고 가끔 2102나 443을 씁니다. 공개 캐스터는 보통 TLS를 쓰지 않습니다.
3. 드론에 인터넷이 있는지 확인하세요. **대시보드 → 셀룰러**가 연결되어 있어야 합니다. 그렇지 않다면 [4G 모뎀은 연결됐지만 인터넷이 안 될 때](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/)를 참고하세요.
4. 일부 셀룰러 요금제는 특이한 아웃바운드 포트를 막습니다. 캐스터가 443번 포트를 제공하면 그 포트를 시도하세요.

## 점검 2: 자격 증명과 마운트포인트

1. **연결 테스트**를 누르세요. **캐스터가 자격 증명을 수락했습니다.** 메시지가 나오면 사용자 이름과 비밀번호가 맞는 것입니다.
2. rtk2go.com을 쓴다면 **사용자 이름**에 실제 이메일 주소를 입력하고 **비밀번호**는 비워 두세요.
3. 이름을 직접 입력하지 말고 **마운트포인트 찾아보기**를 눌러 목록에서 마운트포인트를 고르세요. 비행하는 곳과 가까운 것을 고르세요.

캐스터가 데이터 대신 소스테이블을 응답하면, NTRIP 로그에 *caster returned sourcetable — check mountpoint*가 나타납니다. 마운트포인트 이름이 잘못되었거나 더 이상 존재하지 않는 것입니다.

## 점검 3: GGA 상향 전송

VRS와 가장 가까운 마운트포인트 방식의 캐스터는 드론의 위치를 알아야 보정 데이터를 보냅니다. 마운트포인트 찾아보기의 **NMEA** 열에 이런 마운트포인트에는 **필수**라고 표시됩니다.

1. **GGA 상향 전송**을 켜세요(기본값은 켜짐). **전송 간격 (초)** 항목의 기본값은 10입니다.
2. **위치 소스**: 비행할 때는 **비행 컨트롤러의 실시간 위치**가 맞습니다. 비행 컨트롤러가 GPS 고정을 보고하기 전에는 UAVcast-Pro가 **고정된 수동 위치**를 쓰므로, 벤치 테스트에서는 가까운 위도와 경도를 입력하세요.
3. **마지막으로 보낸 GGA**가 갱신되는지 지켜보세요.

캐스터가 조용해지면 UAVcast-Pro가 스스로 다시 연결하며, 로그에 *no data from caster for …s — reconnecting*가 나타납니다. 인터넷이 잠깐 끊겼다면 보정 데이터는 몇 초 안에 다시 들어옵니다.

## 점검 4: UAVcast-Pro에서 수신기까지

보정 데이터는 MAVLink `GPS_RTCM_DATA` 메시지로 비행 컨트롤러 링크를 거쳐 GPS에 전달됩니다.

1. **비행 컨트롤러 → 연결**에서 비행 컨트롤러가 **연결됨**이어야 합니다. 그렇지 않다면 [MAVLink 하트비트가 없을 때](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/)를 참고하세요.
2. **GPS 품질** 카드를 확인하세요. **수신기에서 RTK 상태가 없습니다**는 비행 컨트롤러가 RTK 상태를 한 번도 보고하지 않았다는 뜻입니다. 연결된 GPS는 보통 RTK를 지원하지 않는 것입니다. RTK에는 u-blox F9P, Here3+, Septentrio Mosaic 같은 반송파 위상 RTK 수신기가 필요합니다. 일반 M8N이나 M10 항법 모듈로는 RTK를 할 수 없습니다.
3. **최근 메시지 유형**에는 수신기가 쓰는 위성 시스템(예: 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou)과 기준국 위치 메시지(1005 또는 1006)가 포함되어야 합니다.

## 점검 5: Float에 머물고 Fixed가 되지 않음

- 안테나가 하늘을 넓게 볼 수 있게 하세요. 나무, 건물, 드론 자체의 전자 장비는 다중 경로와 노이즈를 일으킵니다.
- 기다리세요. 좋은 조건에서도 콜드 스타트에는 1~2분이 걸릴 수 있습니다.
- 더 가까운 기준국을 고르세요. 정확도와 고정 가능성은 기준국과의 거리에 따라 떨어집니다.
- **GPS 품질**의 **마지막 보정**은 몇 초 안에 머물러야 합니다. 값이 계속 커진다면 링크에서 보정 데이터가 손실되고 있는 것입니다.

## 그래도 작동하지 않나요?

**NTRIP 클라이언트**를 선택한 상태로 [로그를 내려받고](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/), 캐스터 제공업체와 GPS 모델을 함께 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요. 전체 설정은 [NTRIP 캐스터로 RTK 설정하기](https://docs.uavmatrix.com/ko/guides/rtk-ntrip-caster/)에 있습니다.

관련 문서: [NTRIP / RTK 설정](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/rtk-corrections-not-arriving/
