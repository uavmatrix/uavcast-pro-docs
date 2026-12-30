# 웹 인터페이스가 열리지 않음

> 설치 후 http://device-ip에서 UAVcast-Pro가 열리지 않나요? 올바른 주소를 찾고, uavcast-web 서비스, 서버 포트, 80번 포트를 확인하세요.

설치 프로그램은 끝났지만 `http://<device-ip>/`에 연결하면 시간 초과되거나, 연결이 거부되거나, 다른 프로그램의 페이지가 나옵니다.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 시간 초과, 또는 페이지가 전혀 열리지 않음 | 주소가 잘못됐거나, 컴퓨터가 다른 네트워크에 있음 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/#check-1) |
| 연결이 거부됨 | 웹 서비스가 실행되지 않음 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/#check-2) |
| nginx나 Apache 같은 다른 웹 페이지 | 다른 프로그램이 80번 포트를 사용함 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/#check-3) |
| 전에는 됐지만 설정을 바꾼 뒤 안 됨 | 서버 포트가 바뀜 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/#check-4) |
| 열리지만 모든 페이지가 애플리케이션으로 넘어감 | 아직 활성화된 라이선스가 없음 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/#check-5) |

## 점검 1: 올바른 주소 사용

웹 인터페이스는 기본적으로 **80번 포트**에서 동작하므로, 주소는 `http://<device-ip>/`입니다.

1. 장치 IP를 찾으세요. 설치 프로그램이 끝날 때 출력합니다. 장치에서 `hostname -I`를 실행해도 됩니다.
2. 기본 호스트 이름의 Raspberry Pi라면 `http://raspberrypi.local/`를 시도하세요.
3. `https://`가 아니라 `http://`를 쓰세요. 웹 인터페이스는 HTTPS를 제공하지 않습니다.
4. 컴퓨터가 장치와 같은 네트워크나 같은 VPN에 있는지 확인하세요. 4G에서는 드론의 VPN 주소를 써야 합니다.

## 점검 2: 웹 서비스가 실행 중인가요?

장치에서 다음을 실행하세요:

```bash
sudo systemctl status uavcast-web
```

**active (running)** 상태가 나와야 합니다. 그렇지 않다면 시작하고, 멈춘 이유를 읽으세요:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

웹 인터페이스는 백그라운드 서비스도 필요합니다. 같은 방법으로 `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `redis-server`를 확인하세요. 전체 목록은 [서비스와 파일](https://docs.uavmatrix.com/ko/reference/services-and-files/)에 있습니다.

## 점검 3: 80번 포트가 이미 사용 중

장치에 다른 웹 서버가 설치되어 있다면 80번 포트를 점유하고 있을 수 있습니다. 누가 듣고 있는지 확인하세요:

```bash
sudo ss -ltnp | grep ':80 '
```

다른 서버를 중지하고 비활성화하세요(예: `sudo systemctl disable --now nginx`). 그다음 `uavcast-web`을 재시작하세요.

## 점검 4: 서버 포트가 바뀜

**애플리케이션 → 설정 → 서버 포트**를 바꾸면 웹 인터페이스가 다른 포트로 옮겨지고, 주소는 `http://<device-ip>:<port>/`가 됩니다. 포트가 기억나지 않는다면 장치에서 확인하세요:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## 점검 5: 모든 페이지가 애플리케이션으로 넘어감

장치에 활성화된 라이선스가 생기기 전까지는 정상입니다. **애플리케이션 → 라이선스 관리자**에서 활성화하세요. 실패하면 [UAVcast-Pro 라이선스가 활성화되지 않을 때](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/)를 참고하세요.

## 점검 6: 설치 프로그램이 끝나지 않음

`uavcast-web`이 없다면(`Unit uavcast-web.service could not be found`), 설치가 일찍 멈춘 것입니다. [설치 실패](https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/)를 참고하세요.

## 그래도 해결되지 않나요?

`systemctl status uavcast-web`과 `journalctl -u uavcast-web --since yesterday`의 출력, 그리고 `/opt/uavcast-pro/installer.log`를 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

관련 문서: [UAVcast-Pro 설치](https://docs.uavmatrix.com/ko/get-started/installation/) · [애플리케이션 설정](https://docs.uavmatrix.com/ko/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/web-interface-wont-open/
