# 4G 모뎀은 연결됐지만 인터넷이 안 될 때

> LTE 모뎀에 신호와 통신사가 보이는데 드론에 인터넷이 없나요? 모뎀 유형, APN, SIM PIN과 데이터, 네트워크 우선순위, 기본 경로를 확인하세요.

**모뎀** 페이지에는 신호, 통신사, 어쩌면 IP 주소까지 표시되지만 드론은 인터넷에 닿지 못합니다. VPN이 연결되지 않고, 라이선스를 확인할 수 없으며, 영상과 텔레메트리가 LTE로 지상국에 전혀 도달하지 못합니다.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 연결된 모뎀 없음 | Linux가 모뎀을 인식하지 못하거나 전원이 부족함 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/#check-1) |
| HiLink 모뎀을 언급하는 오류, 또는 USB 모뎀에 연결 버튼이 없음 | 모뎀 유형이 잘못 선택됨 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/#check-2) |
| 네트워크에는 등록됐지만 IPv4 주소가 없음 | APN이나 PIN이 잘못됐거나 SIM에 데이터가 없음 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/#check-3) |
| 모뎀에 IP 주소는 있지만 인터넷이 여전히 Wi-Fi로 나감 | 네트워크 우선순위가 Wi-Fi 우선으로 설정됨 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/#check-4) |
| 집에서는 되지만 현장에서는 안 됨(또는 반대) | 로밍, 커버리지, 또는 모뎀 서브넷과 겹치는 집 네트워크 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/#check-5) |

![기존 방식 (PPP)이 선택되고 연결된 모뎀 없음 패널이 보이는 UAVcast-Pro 모뎀 페이지](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*기존 방식 (PPP)이 선택되고 모뎀이 꽂혀 있지 않은 모뎀 페이지. 모뎀이 연결되면 오른쪽 카드에 신호 품질, 상태, 통신사, IPv4 정보가 표시됩니다.*

## 점검 1: 모뎀이 감지되나요?

페이지에 **연결된 모뎀 없음**이 나오면:

1. 모뎀의 전원 표시등이 켜져 있고 USB 포트에 단단히 꽂혀 있는지 확인하세요.
2. 모뎀은 Raspberry Pi의 USB 포트가 공급하는 전류보다 많이 끌어갈 수 있습니다. 대시보드의 **전원 공급** 행을 보세요. **전압이 너무 낮습니다 - 더 강력한 전원 공급 장치를 사용하세요**라고 나오면 전원부터 해결하세요: [저전압과 스로틀링](https://docs.uavmatrix.com/ko/troubleshooting/undervoltage-and-throttling/).
3. Pi에서 `lsusb`를 실행해 모뎀이 보이는지 확인하고, `mmcli -L`을 실행해 ModemManager가 모뎀을 찾았는지 확인하세요. HiLink 모뎀은 `mmcli`에 나오지 않고, 대신 `ip addr`에 네트워크 인터페이스로 나타납니다.

모뎀이 감지되면 페이지에 자동으로 나타납니다.

## 점검 2: 맞는 모뎀 유형 고르기

USB 모뎀에는 두 종류가 있으며, **모뎀 유형**은 사용하는 모뎀과 맞아야 합니다.

|  | **HiLink** | **기존 방식 (PPP)** |
| --- | --- | --- |
| Linux에서 보이는 방식 | 네트워크 어댑터(모뎀이 작은 라우터 역할을 함) | ModemManager가 관리하는 모뎀 |
| 연결 주체 | 모뎀이 자동으로 | UAVcast-Pro가 **연결**과 **연결 해제** 버튼으로 |
| Huawei 예시 | E3372**h** | E3372**s** |

HiLink 모뎀에 **기존 방식 (PPP)** 유형을 골랐다면 로그에 *HiLink modem detected … Please change your modem type to 'HiLink' in settings.*라고 나옵니다. **모뎀 유형**을 바꾸면 오류가 사라집니다.

## 점검 3: APN, PIN과 SIM

**기존 방식 (PPP)** 모뎀이라면:

1. 먼저 **액세스 포인트 이름 (APN, 선택 사항)** 칸을 비워 두세요. 그러면 UAVcast-Pro가 네트워크의 기본 APN과 SIM에 알려진 APN을 시도하고, 동작한 값을 기억합니다(로그에 *Found a working … it will be used from now on*가 나타납니다).
2. 실패하면 통신사가 알려 준 모바일 데이터용 APN을 입력하세요. 통신사에 따라 **사용자 이름 (선택 사항)** 및 **비밀번호 (선택 사항)** 값도 필요할 수 있습니다.
3. SIM에 PIN이 있다면 **PIN 코드 (선택 사항)** 칸에 입력하세요. 또는 SIM을 휴대폰에 넣어 PIN을 끄세요. **모뎀 정보** 아래의 **잠금 해제 필요**에서 SIM이 잠겨 있는지 확인할 수 있습니다.
4. SIM을 휴대폰에 넣고 모바일 데이터가 되는지, 요금제에 데이터가 남아 있는지 확인하세요.

**HiLink** 모뎀은 APN을 모뎀 자체 웹 페이지에서 설정합니다. 보통 `http://192.168.8.1`입니다. Pi에서 열거나, 모뎀을 노트북에 꽂아서 여세요.

> **UAVcast-Pro는 계속 시도합니다**
>
> 기존 방식 모뎀은 부팅할 때 연결되고, 신호가 끊겼다가 돌아오면 스스로 다시 연결합니다. 연결은 됐지만 주소를 받지 못하면 UAVcast-Pro가 raw-IP 모드로 바꾸고 다시 시도합니다. 설정을 바꾸기 전에 부팅 후 1분 정도 기다리세요.

## 점검 4: 모뎀을 기본 경로로 설정

Pi가 Wi-Fi나 이더넷에도 연결되어 있다면, 트래픽은 우선순위가 높은 인터페이스로 나가며 반드시 모뎀으로 나가지는 않습니다.

1. **네트워크**로 가세요.
2. **네트워크 우선순위**에서 비행 전에 **모뎀 우선 (실외 모드)** 옵션을 고르세요. **WiFi 우선 (실내 모드)** 옵션은 집에서 셀룰러 데이터를 아끼지만 모든 트래픽을 Wi-Fi로 보냅니다.
3. **네트워크 인터페이스**에서 모뎀 인터페이스에 **기본값** 표시가 있고, **기본 게이트웨이**가 모뎀 인터페이스를 *via*로 가리키는지 확인하세요.

![네트워크 우선순위가 자동으로 설정되고 wlan0이 기본 경로로 표시된 인터페이스 표가 있는 네트워크 페이지](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*자동 (시스템 기본값)이 켜져 있고 Wi-Fi(wlan0)가 기본 경로인 네트워크 페이지. 모뎀으로 보내려면 여기에서 모뎀 우선 (실외 모드) 옵션을 선택하세요.*

모뎀만 거쳐서 Pi에서 테스트하세요:

```bash
ping -c 3 -I wwan0 1.1.1.1   # 기존 방식 모뎀(인터페이스 이름은 다를 수 있음)
ip route                     # 처음 나오는 "default via" 줄이 사용 중인 경로입니다
```

## 점검 5: 현장에서만 생기는 문제

- **로밍**: 해외에서 쓰는 SIM은 통신사에서 로밍을 켜야 할 수 있습니다. 같은 SIM을 넣은 휴대폰에서 확인하세요.
- **커버리지**: **신호 품질**과 **통신 기술**을 확인하세요. 일부 IoT SIM은 특정 대역이나 기술에서만 동작합니다.
- **서브넷 충돌**: HiLink 모뎀은 `192.168.8.x` 주소를 나눠 줍니다. 집이나 사무실 네트워크도 `192.168.8.0/24`를 쓰면 라우팅이 깨집니다. LAN이나 모뎀의 서브넷을 바꾸세요.

## 그래도 인터넷이 없나요?

**모뎀 관리자**를 선택한 상태로 [로그를 내려받고](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/), `mmcli -m 0`과 `ip route`의 출력을 덧붙이세요. 그다음 모뎀 모델과 통신사를 함께 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

관련 문서: [셀룰러 모뎀](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/cellular-modem/) · [네트워크](https://docs.uavmatrix.com/ko/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/
