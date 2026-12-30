# 시뮬레이터

> 내 컴퓨터에서 MavCraft GCS로 실제 ArduPilot이나 PX4 자동 조종 장치를 시뮬레이션 멀티콥터, 비행기, VTOL, 로버 또는 잠수함과 함께 시작하고, 비행하기 전에 미션을 시험하세요.

**시뮬레이터** 패널은 내 컴퓨터에서 실제 ArduPilot이나 PX4 코드를 시뮬레이션 기체와 함께 실행합니다. 배우거나, 실제로 비행하기 전에 미션이나 안전 설정을 시험할 때 쓰세요.

상단 막대에서 연결된 기체가 없을 때 **시뮬레이터**를 누르거나, Fly 지도를 오른쪽 클릭하고 **여기서 시뮬레이션**을 고르세요.

## 시뮬레이션 기체 시작하기

![시뮬레이터 패널. 홈 위치, ArduPilot 또는 PX4, 기체 종류, 모델, 펌웨어, 방향, 시뮬 속도, 기체 수, 시작 후 연결 버튼이 있습니다](https://docs.uavmatrix.com/ko/img/mavcraft/settings/sim-drawer.webp)

1. **홈:** 지도의 주황색 핀을 기체가 시작할 곳으로 끌어다 놓으세요.
2. **ArduPilot** 또는 **PX4**를 고르고, 기체 종류와 **모델**을 정하세요.
3. **펌웨어** 버전을 고르세요. 보통은 **안정**을 고릅니다.
4. **시작 후 연결**을 클릭하세요.

시뮬레이터는 처음 사용할 때 몇 MB를 내려받습니다. 그 뒤에는 오프라인에서도 작동합니다. 기체는 실제 기체처럼 작동합니다. 무장하고, 모드를 바꾸고, 미션을 업로드할 수 있습니다.

- **시뮬 속도**는 시간을 빠르게 흐르게 합니다. 예를 들어 긴 미션을 시험할 때 씁니다.
- **기체**는 군집을 시작합니다. 각 기체는 자기 ID를 받고, 서로 5 m 떨어져 놓입니다.
- **매개변수 초기화**는 지난번 설정 대신 기본 설정에서 시작합니다.
- **실행 중**에는 기체 목록이 나오며, **재시작**과 **중지** 버튼이 있습니다.

계획을 시험하려면 [계획 화면](https://docs.uavmatrix.com/ko/mavcraft/plan/)을 열고 **시뮬레이터에서 비행**을 고르세요. 계획은 자동으로 업로드됩니다.

> **Windows와 PX4**
>
> Windows에서는 PX4가 WSL에서 실행됩니다. WSL이 없다면, 관리자 권한의 PowerShell에서 아래 명령을 한 번 실행한 다음 Windows를 다시 시작하세요:
>
> ```powershell
> wsl --install
> ```

## 고급

![고급 항목. 추가 명령줄 입력란에 예시로 --rate 400이 있고, 직접 빌드한 SITL 사용 버튼이 있습니다](https://docs.uavmatrix.com/ko/img/mavcraft/settings/sim-advanced.webp)

- **추가 명령줄:** 시뮬레이터에 전달할 옵션입니다. PX4의 경우 매개변수를 `NAME=VALUE` 형식으로 입력하세요.
- **직접 빌드한 SITL 사용:** 직접 빌드한 프로그램을 실행합니다. macOS에서 필요하며, 바꾼 펌웨어를 쓸 때도 필요합니다.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# 그다음 build/sitl/bin/arducopter를 고르세요
```

설정 없이 가볍게 보려면 대신 [데모](https://docs.uavmatrix.com/ko/mavcraft/connections/#demo)를 사용하세요.

Source: https://docs.uavmatrix.com/ko/mavcraft/simulator/
