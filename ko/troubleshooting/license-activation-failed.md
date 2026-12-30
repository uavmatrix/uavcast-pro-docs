# UAVcast-Pro 라이선스가 활성화되지 않을 때

> UAVcast-Pro의 잘못된 라이선스 키, 최대 활성화 수 도달, 라이선스 활성화 실패를 해결하세요. 키, 인터넷, 남은 슬롯, 교체한 하드웨어를 확인합니다.

**애플리케이션 → 라이선스 관리자**에서 키를 입력하고 **확인**을 누르면, **라이선스가 성공적으로 활성화되었습니다** 대신 오류가 나옵니다. 이 장치에 라이선스가 활성화되기 전까지는 모든 페이지가 **애플리케이션**으로 돌아갑니다.

> 드론을 활성화하려면 UAVcast-Pro 라이선스가 필요합니다. UAVmatrix 스토어에서 구매하세요.
>
> [UAVcast-Pro 구매](https://uavmatrix.com/ko/checkout) · [요금제와 가격 보기](https://uavmatrix.com/ko/products)

![라이선스 관리자가 있는 애플리케이션 페이지: 라이선스 키 칸, 라이선스 세부 정보, 활성화된 장치 표](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*활성화된 장치에서 본 애플리케이션 → 라이선스 관리자: 라이선스 세부 정보와 활성화된 장치 표이며, 이 장치에 현재 표시가 있습니다.*

| 보이는 증상 | 가능한 원인 | 시작 위치 |
| --- | --- | --- |
| 잘못된 라이선스 키입니다, 또는 키 형식이 맞지 않음 | 오타, 불필요한 공백, 또는 다른 제품의 키 | [점검 1](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/#check-1) |
| 최대 활성화 수에 도달했습니다 | 키의 장치 슬롯이 모두 사용 중임 | [점검 2](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/#check-2) |
| 전에는 됐지만 새 SD 카드나 새 보드 후에 다시 요청함 | 장치가 새 장치로 간주됨 | [점검 3](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/#check-3) |
| 라이선스 활성화에 실패했습니다, 또는 아무 일도 일어나지 않음 | 인터넷 없음, 또는 장치의 시간이 잘못됨 | [점검 4](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/#check-4) |
| 라이선스 서비스에 연결할 수 없음 | UAVcast-Pro 백그라운드 서비스가 실행되지 않음 | [점검 5](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/#check-5) |
| 라이선스 상태: 만료됨 | 기간이 정해진 라이선스가 만료됨 | [점검 6](https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/#check-6) |

## 점검 1: 키 자체 확인

1. 주문 이메일이나 [uavmatrix.com](https://uavmatrix.com/)의 계정에서 키를 복사해 **라이선스 키** 칸에 붙여 넣으세요. 키를 직접 입력하는 것이 오류의 가장 흔한 원인입니다.
2. 키 앞뒤에 공백이 없는지 확인하세요.
3. **확인**을 누르세요.

## 점검 2: 장치 슬롯 비우기

각 라이선스는 정해진 수의 장치를 허용합니다(**허용 장치**). **남은 장치**가 0이면 활성화는 **최대 활성화 수에 도달했습니다. 다른 장치를 먼저 비활성화하거나 라이선스를 업그레이드하세요.** 오류와 함께 실패합니다.

1. 라이선스가 활성화되어 있는 장치에서 **애플리케이션 → 라이선스 관리자 → 활성화된 장치**를 여세요.
2. 더 이상 쓰지 않는 장치를 찾아 **등록 해제**를 누르세요. 슬롯은 바로 비워집니다.
3. 새 장치를 활성화하세요.

활성화된 장치에 전혀 접근할 수 없다면, 라이선스 키와 함께 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 문의하세요. 슬롯을 비워 줄 수 있습니다. 슬롯을 늘리려면 [uavmatrix.com](https://uavmatrix.com/)에서 라이선스에 장치를 더 구매하세요.

## 점검 3: SD 카드나 보드를 교체했습니다

라이선스는 저장 장치를 포함한 하드웨어에 묶입니다. 새 SD 카드, 새 SSD, 새 보드는 새 장치로 간주되어 새 슬롯을 차지합니다. 옮기기 전이나 후에 점검 2처럼 **활성화된 장치**에서 이전 항목을 등록 해제하세요. **이 장치에서는 라이선스가 이미 활성화되어 있습니다**는 오류가 아닙니다. 키가 이미 여기서 활성화되어 있었다는 뜻입니다.

## 점검 4: 인터넷 연결과 시간

활성화는 HTTPS(포트 443)로 UAVmatrix 라이선스 서버에 연결하므로, 그 순간 장치에 인터넷이 제대로 되어 있어야 합니다.

1. 장치에서 `curl -I https://uavmatrix.com`을 실행하세요. 타임아웃이 아니라 HTTP 응답이 와야 합니다.
2. 셀룰러 모뎀을 쓴다면 실제로 인터넷이 되는지 확인하세요: [4G 모뎀은 연결됐지만 인터넷이 안 될 때](https://docs.uavmatrix.com/ko/troubleshooting/modem-no-internet/).
3. `date`로 날짜를 확인하세요. 시계가 틀리면 HTTPS 연결을 열 수 없습니다. 실시간 시계가 없는 보드는 부팅 후 인터넷에서 시간을 맞추므로, 부팅 후 1분을 기다렸다가 다시 시도하세요.

## 점검 5: 라이선스 서비스에 연결할 수 없음

이 메시지는 인터넷이 아니라 UAVcast-Pro의 백그라운드 서비스에 웹 인터페이스가 닿지 못한다는 뜻입니다. 서비스를 재시작한 뒤 다시 시도하세요:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

**active (running)** 상태가 유지되지 않으면, **라이선스 관리자**를 선택한 상태로 [로그를 내려받으세요](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/).

## 점검 6: 만료된 라이선스

라이선스 세부 정보에는 **라이선스 상태:** 항목과 **만료일:** 항목이 표시됩니다. 만료된 라이선스는 [uavmatrix.com](https://uavmatrix.com/)에서 갱신해야 합니다.

> **64비트 운영체제**
>
> UAVcast-Pro v6는 64비트 OS에서만 동작합니다. 여기까지 왔다면 OS는 문제가 없습니다. 32비트 OS에서는 설치 프로그램이 이미 *No installation candidate*와 함께 멈춥니다.

## 그래도 실패하나요?

**라이선스 관리자**를 선택한 상태로 [로그를 내려받으세요](https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/). 로그에는 라이선스 서버의 응답 코드가 들어 있습니다. 예를 들어 남은 슬롯이 없을 때는 `code 550`이 나옵니다. 로그와 함께 키의 처음 4자와 마지막 4자를 **[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 보내세요.

Fleet Manager를 사용하나요? 활성화는 정상이어도 페어링 단계에서 거부될 수 있습니다. [페어링 코드가 잘못되었거나 만료됨](https://docs.uavmatrix.com/ko/troubleshooting/pairing-code-invalid/)을 참고하세요.

관련 문서: [라이선스 활성화](https://docs.uavmatrix.com/ko/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/license-activation-failed/
