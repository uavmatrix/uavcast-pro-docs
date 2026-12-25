# 비행 컨트롤러에서 MAVLink 하트비트가 없을 때

> UAVcast-Pro에 하트비트 없음이나 장치 대기 중이 표시되나요? USB 케이블, TELEM 배선, SERIAL 프로토콜과 보드레이트를 확인한 뒤 자동 감지를 사용하세요.

**비행 컨트롤러 → 연결** 페이지에 **하트비트 없음**, **장치 대기 중**, **보드레이트 감지 중** 또는 **검색 중**이 표시되고, 대시보드의 **비행 컨트롤러** 행이 초록색으로 바뀌지 않습니다. UAVcast-Pro가 아직 비행 컨트롤러의 신호를 듣지 못하고 있는 것입니다.

이 페이지에는 실시간 **연결 확인**이 있습니다. 1초마다 각 단계를 한 번씩 검사하고, 처음 발견한 문제를 설명합니다. 이 문서를 읽기 전에 먼저 보세요. 보통 이 문서보다 빠릅니다.

![네 개의 행이 있는 연결 확인 카드: 비행 컨트롤러가 연결됨, 읽을 수 있는 비행 컨트롤러 데이터, 비행 컨트롤러 응답, 지상국으로 전송](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*정상 작동하는 링크의 연결 확인: 네 단계가 모두 통과합니다. 링크가 실패하면 처음 실패한 단계가 표시되고 설명이 붙습니다.*

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 장치 대기 중, 또는 비행 컨트롤러가 연결됨: 감지되지 않음 | 데이터 케이블이 없거나 보드에 전원이 들어오지 않음 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/#check-1) |
| 선에 신호는 있지만 읽을 수 있는 데이터가 없음 | 보드레이트가 잘못됐거나, TX/RX가 바뀌었거나, 포트가 MAVLink로 설정되지 않음 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/#check-2) |
| 읽을 수 있는 데이터의 손상 비율이 높음 | 배선이 느슨하거나 길거나, 접지가 빠졌거나, 전기 노이즈 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/#check-3) |
| 포트가 다른 프로그램에서 사용 중으로 표시됨 | 다른 프로그램이 시리얼 포트를 점유하고 있음 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/#check-4) |
| 상태가 꺼짐 또는 중지됨 | 링크가 꺼져 있음 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/#check-5) |

## 점검 1: 비행 컨트롤러가 아예 보이나요?

**USB로 연결할 때:**

1. 비행 컨트롤러에 전원이 들어와 있고, USB 케이블이 동반 컴퓨터에 연결되어 있는지 확인하세요.
2. 다른 케이블을 써 보세요. 많은 USB 케이블은 충전만 되고 데이터는 전달하지 않습니다. 보드에 불은 들어오는데 **비행 컨트롤러가 연결됨**에 **감지되지 않음**이라고 나오면, 대개 케이블이 원인입니다.
3. **링크 유형**에서 **USB**를 고르고 **포트**는 **자동**으로 두세요. 자동 설정은 비행 컨트롤러를 찾고, 장치 번호가 바뀌어도 따라갑니다.

**TELEM 포트로 연결할 때(UART / Serial):**

1. **링크 유형**에서 **UART / Serial**을 고르세요.
2. 배선을 확인하세요: 비행 컨트롤러 **TX → RX**(동반 컴퓨터), **RX → TX**, **GND → GND**. 접지선이 빠진 것이 흔한 원인입니다.
3. Raspberry Pi에 TELEM 포트로 전원을 공급하지 마세요. 별도로 전원을 연결하세요.

> **Raspberry Pi 시리얼 포트**
>
> 설치 프로그램은 Pi의 UART를 켜고, `cmdline.txt`에서 시리얼 콘솔을 제거합니다. Pi 3, 4 또는 Zero 2 W에서는 UART를 온전히 쓸 수 있도록 Bluetooth도 끕니다. UAVcast-Pro를 설치한 뒤에 OS를 다시 설치했다면 설치 프로그램을 다시 실행하세요.

## 점검 2: 비행 컨트롤러의 포트 설정 맞추기

TELEM 포트에서는 비행 컨트롤러가 UAVcast-Pro가 듣는 속도로 MAVLink를 보내야 합니다. USB 연결은 보드레이트를 사용하지 않습니다.

1. 비행 컨트롤러를 USB로 Mission Planner나 QGroundControl에 연결하세요.
2. 전체 매개변수 목록을 열고 배선한 시리얼 포트를 찾으세요. TELEM1은 `SERIAL1`, TELEM2는 `SERIAL2`입니다.
3. `SERIALx_PROTOCOL`을 `2`(MAVLink2)로 설정하세요. 매개변수를 저장하고 비행 컨트롤러를 재부팅하세요.
4. `SERIALx_BAUD` 값을 확인하세요. UAVcast-Pro에서는 **전송 속도**를 **자동**으로 두거나 같은 값을 고르세요.

**자동**일 때 UAVcast-Pro는 57600, 115200, 921600, 1500000, 460800, 230400, 500000 보드레이트를 차례로 시도하고, 동작한 값을 기억합니다. 찾는 동안 상태에 *Trying … baud (n of 7)*가 표시됩니다.

> **UAVcast-Pro가 대신 찾게 하기**
>
> **자동 감지**를 누르세요. 링크를 잠시 멈추고 모든 포트와 보드레이트를 듣고, 찾은 값을 저장합니다. 최대 1분이 걸릴 수 있습니다. **비행 컨트롤러를 찾지 못했습니다**가 나오면 **시도한 내용 보기**를 열어 테스트한 포트와 속도를 각각 확인하세요.

## 점검 3: 손상된 데이터

**읽을 수 있는 비행 컨트롤러 데이터**에 *damaged* 비율이 표시되면, 바이트는 도착하지만 손상된 상태입니다. 대개 배선이 느슨하거나 길거나, 접지선이 빠졌거나, 모터와 전원선에서 노이즈가 나는 경우입니다.

- 커넥터를 다시 끼우고 케이블을 짧게 줄이세요.
- 신호선을 ESC와 배터리 선에서 떨어뜨려 배선하세요.
- `SERIALx_BAUD`를 더 낮은 값, 예를 들어 57600이나 115200으로 시도하세요.

## 점검 4: 포트가 사용 중

**포트** 목록에는 다른 프로그램이 점유 중인 포트가 표시됩니다(*in use by …*). 직접 실행한 MAVProxy나 두 번째 라우터 같은 프로그램을 중지하거나, 다른 포트를 고르세요.

## 점검 5: 링크가 켜져 있나요?

페이지 상단의 **링크 사용**이 켜져 있어야 합니다. 상태에 **링크 중지됨**이 나오면 **연결**을 누르세요. 설정은 재시작 없이 바로 적용됩니다.

## 그래도 하트비트가 없나요?

**Mavlink 관리자**를 선택한 상태로 [로그를 내려받으세요](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/). 포함된 `diagnostics.txt`에는 시리얼 장치, 이를 점유한 프로세스, 커널의 USB 및 전원 이벤트가 나와 있습니다. 연결 문제를 해결하려면 지원팀에 필요한 정보입니다.

비행 컨트롤러가 **연결됨**으로 나오는데 지상국이 여전히 기다린다면 [지상국에 텔레메트리가 없음](https://docs.uavmatrix.com/ko/troubleshooting/no-telemetry-in-gcs/)으로 가세요.

관련 문서: [비행 컨트롤러 연결](https://docs.uavmatrix.com/ko/uavcast-pro/flight-controller/) · [하드웨어 요구 사항](https://docs.uavmatrix.com/ko/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/no-mavlink-heartbeat/
