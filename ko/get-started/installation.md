# UAVcast-Pro 설치

> 64비트 Raspberry Pi OS, Debian, Ubuntu(arm64 또는 amd64)에 명령 한 줄로 UAVcast-Pro를 설치하고, 웹 인터페이스를 열어 관리자 사용자를 만드세요.

명령어 한 줄로 설치

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

동반 컴퓨터(64비트 Raspberry Pi OS, Debian 또는 Ubuntu, 인터넷 연결 필요)에서 실행하세요. 아래 단계에서는 명령이 하는 일과 장치를 준비하는 방법을 설명합니다.

> 드론을 활성화하려면 UAVcast-Pro 라이선스가 필요합니다. UAVmatrix 스토어에서 구매하세요.
>
> [UAVcast-Pro 구매](https://uavmatrix.com/ko/checkout) · [요금제와 가격 보기](https://uavmatrix.com/ko/products)

UAVcast-Pro는 64비트 Debian 계열 Linux(Raspberry Pi OS, Debian, Ubuntu, arm64 또는 amd64)라면 명령 한 줄로 설치할 수 있습니다. 설치 프로그램이 최신 릴리스를 내려받고, 의존 패키지와 서비스를 설치한 뒤, 끝나면 웹 인터페이스 주소를 표시합니다. 약 10분이 걸리며, Raspberry Pi Zero 2 W, 2, 3에서는 약 30분이 걸립니다.

## 시작하기 전에

- 동반 컴퓨터에 64비트 OS가 설치되어 있어야 합니다. `uname -m`으로 확인하세요. `aarch64` 또는 `x86_64`가 출력되어야 합니다.
- 루트 디스크에 500 MB 이상의 여유 공간이 있어야 합니다(`df -h /`).
- 설치하는 동안 장치가 인터넷에 연결되어 있어야 합니다.
- SSH 또는 장치의 키보드와 화면이 필요하며, `sudo` 권한이 있는 사용자가 있어야 합니다.

## 1단계: 운영체제 쓰기

**Raspberry Pi**

1. [Raspberry Pi Imager](https://www.raspberrypi.com/software/)를 열고 Pi 모델을 고르세요.
2. **Raspberry Pi OS (64-bit)** 항목을 선택하세요. **Lite** 버전으로 충분하며, 영상에 쓸 CPU를 더 남겨 줍니다.
3. OS 사용자 지정 설정을 여세요. 호스트 이름, 사용자 이름과 비밀번호, Wi-Fi 네트워크와 국가를 설정하고 SSH를 켜세요.
4. 카드에 이미지를 쓰고, 카드를 Pi에 넣은 뒤 전원을 켜세요.

Raspberry Pi용 Ubuntu Server 64비트도 사용할 수 있습니다.

**기타 arm64 보드**

제조사의 64비트 Ubuntu 또는 Debian 이미지를 쓰세요(예: NVIDIA Jetson용 JetPack의 Ubuntu). 첫 부팅 설정을 마치고 SSH를 켜세요.

Raspberry Pi가 아닌 arm64 보드에는 UAVcast-Pro 6.5.3 이상이 필요합니다. 이전 설치 프로그램은 *Device is not a Raspberry Pi*라는 메시지와 함께 멈춥니다.

**x86-64 PC**

64비트 Debian 또는 Ubuntu(Server 또는 Desktop)를 설치하세요. 설치 프로그램은 릴리스 버전을 확인하지 않으니, Ubuntu 22.04 LTS 이상처럼 최신 지원 릴리스를 사용하세요.

그다음 SSH로 로그인해 시스템을 업데이트하세요:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## 2단계: 설치 프로그램 실행

드론에서 다음을 실행하세요:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

설치 프로그램은 다음 작업을 합니다:

1. 아키텍처를 확인하고, 맞는 릴리스를 `/opt/uavcast-pro`에 내려받습니다.
2. 필요한 시스템 패키지를 설치합니다: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python 등.
3. Raspberry Pi에서는 비행 컨트롤러가 쓸 수 있도록 GPIO UART를 비웁니다. `cmdline.txt`에서 시리얼 콘솔을 제거하고 Bluetooth를 UART에서 옮깁니다. 또한 카메라 두 대를 쓸 수 있도록 카메라 메모리 풀 크기를 늘립니다. 원래의 `config.txt`와 `cmdline.txt`는 먼저 백업합니다.
4. ZeroTier, Tailscale, mavlink-router, MediaMTX를 설치합니다.
5. UAVcast-Pro 서비스를 설치하고 시작합니다.
6. 핵심 도구가 있는지 확인하고 웹 주소를 표시합니다.

설치가 끝나면 다음과 같은 메시지가 나타납니다:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

UART와 카메라 변경 사항을 적용하려면 재부팅하세요:

```bash
sudo reboot
```

> **느린 보드는 끝날 때까지 기다리세요**
>
> Pi Zero 2 W에서는 apt 작업 중에 진행 막대가 몇 분 동안 멈춰 있을 수 있습니다. 두 번째 설치를 시작하지 마세요. 설치 프로그램은 중복 실행을 거부하며, 두 번째 복사본은 첫 번째 설치를 더 느리게만 합니다. 전체 로그는 `/opt/uavcast-pro/installer.log`에 있습니다.

### 특정 버전 설치

장치의 아키텍처에서 사용할 수 있는 버전을 확인하세요:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

`-b` 옵션으로 원하는 버전을 설치하세요:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

나중에 웹 인터페이스에서 버전을 바꿀 수도 있습니다. [UAVcast-Pro 업데이트](https://docs.uavmatrix.com/ko/get-started/updating/)를 참고하세요.

## 3단계: 웹 인터페이스 열기

같은 네트워크에 있는 컴퓨터에서 브라우저를 열고, 설치 프로그램이 표시한 주소(예: `http://192.168.1.50`)로 이동하세요. 웹 인터페이스는 포트 **80**에서 실행됩니다.

주소를 모른다면:

- Raspberry Pi Imager에서 설정한 호스트 이름을 시도하세요(예: `http://raspberrypi.local`). 이 방법은 mDNS가 필요하며, 대부분의 가정 네트워크와 macOS, Linux, Windows 10 이상에서 동작합니다.
- 공유기의 연결된 클라이언트 목록에서 장치를 찾으세요.
- 장치에서 `hostname -I`를 실행하세요.

UAVcast-Pro에는 아직 라이선스가 없으므로 처음 보이는 페이지는 **애플리케이션**입니다. 장치에 라이선스를 등록하기 전까지 사이드바는 흐리게 표시된 상태로 남아 있으며 *이 기능에는 라이선스가 필요합니다*가 나타납니다.

## 4단계: 라이선스 활성화

**애플리케이션 → 라이선스 관리자**에서 **라이선스 키 입력** 칸에 키를 붙여 넣고 **확인**을 선택하세요. 이 작업에는 장치의 인터넷 연결이 필요합니다. 전체 절차, 장치 슬롯, 라이선스 옮기기는 [라이선스와 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)에서 다룹니다.

## 5단계: 관리자 사용자 만들기

새로 설치한 상태에는 **사용자도 로그인도 없습니다**. 웹 인터페이스에 접근할 수 있는 사람은 누구나 전체 관리자 권한을 갖습니다. 드론을 공유 네트워크나 인터넷에 연결하기 전에 관리자 계정을 만드세요.

1. 사이드바에서 (**관리** 아래의) **사용자**로 이동하세요.
2. **사용자 추가**를 선택하세요.
3. **사용자 이름**(3자 이상)과 **비밀번호**(6자 이상)를 입력하세요. 첫 사용자는 항상 **관리자**입니다.
4. **사용자 만들기**를 선택하세요.

이제부터 웹 인터페이스는 로그인을 요구합니다. 세션은 7일 동안 유지됩니다. 읽기 전용 계정은 [사용자 및 접근 권한](https://docs.uavmatrix.com/ko/uavcast-pro/users/)을 참고하세요.

## 설치되는 항목

| 항목 | 위치 |
| --- | --- |
| 애플리케이션, 실행 파일, 데이터베이스(`uavcast.db`), 로그 | `/opt/uavcast-pro` |
| 설치 로그 | `/opt/uavcast-pro/installer.log` |
| systemd 서비스 | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink 라우터 설정 | `/etc/mavlink-router/main.conf` (UAVcast-Pro가 생성하므로 직접 편집하지 마세요) |

웹 서비스가 실행 중인지 확인하세요:

```bash
sudo systemctl status uavcast-web
```

## 제거

설치 프로그램에는 제거 모드가 있습니다. 모든 UAVcast-Pro 서비스, 설정 데이터베이스, `/opt/uavcast-pro`의 프로그램 파일을 중지하고 삭제합니다. UAVcast-Pro가 설치했다면 ZeroTier, Tailscale, Redis도 완전히 삭제합니다. NetworkManager, ModemManager, GStreamer 같은 일반 패키지는 그대로 남습니다.

UAVcast-Pro 6.5.3부터는 `/opt/uavcast-pro/recordings`의 비행 녹화 파일이 남습니다. 녹화 파일도 지우려면 `--delete-recordings`를 추가하세요. UAVcast-Pro를 설치하기 전부터 있던 ZeroTier, Tailscale, Redis까지 지우려면 `--purge-deps`를 추가하세요. 이전 버전에서는 제거하면 녹화 파일을 포함해 `/opt/uavcast-pro` 폴더 전체가 삭제되므로, 보관할 녹화 파일은 먼저 복사해 두세요.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

> **먼저 라이선스를 등록 해제하세요**
>
> 제거해도 라이선스 슬롯은 비워지지 않습니다. 장치를 초기화하기 전에 **애플리케이션 → 라이선스 관리자**에서 장치를 등록 해제하세요. 그렇지 않으면 다른 장치 없이는 슬롯을 비울 수 없습니다. [라이선스와 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/#unregister-a-device)를 참고하세요.

## 4.x 또는 5.x에서 업그레이드

버전 6은 처음부터 새로 작성되었으며, 4.x나 5.x의 설정을 가져올 수 없습니다. 지상국, 카메라, 모뎀 설정을 적어 두세요. 그다음 새 64비트 OS를 쓰고 버전 6을 설치하세요.

설치 프로그램이 *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro* 메시지를 표시하면 먼저 이전 버전을 삭제하세요. 이전 설정도 함께 삭제됩니다:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## 설치가 실패할 때

| 메시지 또는 증상 | 해결 방법 |
| --- | --- |
| *No installation candidate for … found!* | OS가 32비트이거나 아키텍처를 지원하지 않습니다. `uname -m`을 확인하고 64비트 이미지로 다시 쓰세요. |
| *Not enough free space. … need 500MB* | 여유 공간을 확보하거나 더 큰 카드를 사용하세요. |
| *Another process is currently using the system package manager* | 자동 업데이트가 실행 중입니다. 몇 분 기다린 뒤 설치 프로그램을 다시 실행하세요. |
| *Another installer is already running* | 먼저 실행 중인 설치가 끝나기를 기다리세요. |
| 빨간 ✗와 함께 표시되는 *Installation completed with errors* | 설치 프로그램을 다시 실행하세요. 같은 문제가 반복되면 `/opt/uavcast-pro/installer.log`를 [support@uavmatrix.com](mailto:support@uavmatrix.com)으로 보내세요. |
| 웹 페이지가 열리지 않음 | `sudo systemctl status uavcast-web`을 확인하고, 호스트 이름 대신 IP 주소로 접속해 보세요. 80번 포트를 다른 프로그램이 쓰고 있지 않은지도 확인하세요. |

더 많은 해결 방법은 [설치 실패](https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/)와 [웹 인터페이스가 열리지 않을 때](https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/)를 참고하세요.

Source: https://docs.uavmatrix.com/ko/get-started/installation/
