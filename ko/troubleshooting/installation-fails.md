# 설치 실패

> No installation candidate found나 failed dependencies 같은 UAVcast-Pro 설치 프로그램 오류를 해결하세요. 64비트 OS, 인터넷, 디스크, 설치 로그를 확인합니다.

`curl -fsSL https://install.uavmatrix.com | sudo bash`를 실행했는데 오류와 함께 멈추거나, 계속 진행되지 않거나, 작동하는 웹 인터페이스 없이 끝났다면 다음을 확인하세요.

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| No installation candidate for … found! | 32비트 OS 또는 지원하지 않는 아키텍처 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | 인터넷 없음 또는 깨진 apt 설정 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/#check-2) |
| Pi Zero 2 W에서 오래 멈춰 있음 | 메모리 부족과 느린 저장장치 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/#check-3) |
| Service failed to start | 설치 후 일부 구성 요소가 시작되지 못함 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/#check-4) |

## 점검 1: 64비트 운영체제

UAVcast-Pro v6는 64비트 OS가 필요합니다. arm64 또는 amd64(x86 PC)여야 합니다. arm64에서 Raspberry Pi가 아닌 보드(Jetson 및 기타 ARM 보드)는 UAVcast-Pro 6.5.3 이상이 필요합니다. 이전 설치 프로그램은 *Device is not a Raspberry Pi*라는 메시지와 함께 멈춥니다.

```bash
dpkg --print-architecture   # arm64 또는 amd64를 출력해야 합니다
uname -m                    # aarch64 또는 x86_64
```

`armhf`, `armv7l` 또는 `i686`가 보이면 32비트 OS입니다. Raspberry Pi Imager로 **Raspberry Pi OS (64-bit)** 이미지를 기록한 뒤 다시 설치하세요. 지원 시스템은 Raspberry Pi OS, Debian, Ubuntu입니다. [지원 하드웨어](https://docs.uavmatrix.com/ko/reference/supported-hardware/)를 참고하세요.

## 점검 2: 인터넷과 apt

설치 프로그램은 UAVcast-Pro와 시스템 패키지를 내려받고, ZeroTier와 Tailscale도 설치합니다.

1. 인터넷 연결을 확인하세요: `curl -I https://install.uavmatrix.com`.
2. `sudo apt update`를 직접 실행하고, 표시되는 오류를 해결하세요. 예를 들어 키가 만료된 타사 저장소가 원인일 수 있습니다.
3. 설치 프로그램을 다시 실행하세요. 여러 번 실행해도 안전합니다.

## 점검 3: 저전력 보드

Raspberry Pi Zero 2 W에서는 설치에 Pi 4나 5보다 훨씬 오래 걸리며, 설치 프로그램이 예상 시간을 표시합니다. 끝날 때까지 기다리세요. 빠른 SD 카드와 안정적인 전원 공급 장치를 사용하세요. 설치 중 저전압으로 리셋되면 설치가 반쯤 끝난 상태로 남습니다.

## 점검 4: 설치 로그 읽기

설치 프로그램은 모든 내용을 `/opt/uavcast-pro/installer.log`에 기록합니다.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

마지막 오류 줄을 확인하세요. 설치 프로그램이 `/opt/uavcast-pro`를 만들기 전에 실패했다면 로그는 `/tmp/uavcast-installer.log`에 있습니다.

## 특정 버전 설치하기

아키텍처에서 사용할 수 있는 버전을 확인하거나 특정 버전을 설치하려면:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # 버전 목록 보기
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # 6.5.2 설치
```

## 아직 실패하나요?

`/opt/uavcast-pro/installer.log`, `cat /etc/os-release`와 `dpkg --print-architecture`의 출력, 보드 모델을 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

관련 문서: [UAVcast-Pro 설치](https://docs.uavmatrix.com/ko/get-started/installation/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/installation-fails/
