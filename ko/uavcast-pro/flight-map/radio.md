# 무선 탭

> UAVcast-Pro 무선 탭에서 비행 컨트롤러의 실시간 RC 채널 PWM 값과 RSSI를 확인하세요. 송신기 스위치와 RC 카메라 전환을 점검할 수 있습니다.

무선 탭에는 비행 컨트롤러가 송신기에서 받는 RC 입력이 표시됩니다. 모든 채널의 PWM 값과 RSSI(신호 세기)를 보여 줍니다. 지상국을 연결하지 않고도 스위치 할당을 확인할 수 있습니다. 예를 들어 [RC 카메라 전환](https://docs.uavmatrix.com/ko/uavcast-pro/camera/multi-camera/)에 쓰는 채널을 점검해 보세요. **비행 지도 → 무선**을 여세요.

![무선 탭: RSSI 표시, 주 조종 채널 4개와 보조 채널, 모두 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*비행 지도 → 무선 화면입니다. RC 수신기가 없는 벤치 장치라서 모든 채널이 0으로 표시됩니다.*

## 표시 내용

- **RSSI**: 비행 컨트롤러가 전달하는 수신기 신호 세기입니다. **신호 없음**, **약함**, **보통**, **좋음**, **매우 좋음** 중 하나로 평가됩니다. 비행 컨트롤러에 RSSI를 설정해야 합니다(ArduPilot에서는 `RSSI_TYPE`).
- **주 조종**: **채널 1 - 롤**, **채널 2 - 피치**, **채널 3 - 스로틀**, **채널 4 - 요**이며, Mission Planner 배치를 따릅니다.
- **보조 채널**: 나머지 채널입니다.

PWM 값은 보통 1000(최소)에서 2000(최대)까지입니다. 한 번도 움직이지 않는 채널은 송신기에서 매핑되지 않았거나, 수신기가 그 채널을 보내지 않는 것입니다.

이 값은 비행 컨트롤러의 `RC_CHANNELS` 메시지에서 오므로, 비행 컨트롤러 링크가 **연결됨** 상태일 때만 갱신됩니다.

Source: https://docs.uavmatrix.com/ko/uavcast-pro/flight-map/radio/
