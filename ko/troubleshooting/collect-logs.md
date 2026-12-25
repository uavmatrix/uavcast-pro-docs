# 지원을 위해 로그 수집하기

> 애플리케이션의 로깅이나 SSH에서 diagnostics.txt가 든 UAVcast-Pro 로그 압축 파일을 내려받고, 필요한 정보와 함께 UAVmatrix 지원팀에 보내는 방법.

로그 파일 하나를 내려받으면 지원팀이 물어볼 질문 대부분에 답할 수 있습니다. 각 압축 파일에는 선택한 서비스 로그와 `diagnostics.txt` 스냅샷이 들어 있습니다. 스냅샷에는 버전, OS와 보드, 설정, 자동 생성된 텔레메트리 라우터 설정, 시리얼 장치와 이를 점유한 프로세스, 커널의 전원 및 USB 이벤트가 담깁니다. 비밀번호, 키, 토큰은 절대 포함되지 않습니다.

## 웹 인터페이스에서 내려받기

1. **애플리케이션**으로 가서 **로깅**까지 스크롤하세요.
2. 첫 번째 목록에서 **모든 로그**를 그대로 두거나, 문제와 맞는 서비스를 고르세요(아래 표 참고).
3. 두 번째 목록에서 문제를 포함하는 시간 범위를 고르세요. 기본값은 **최근 2시간**입니다.
4. **다운로드**를 누르세요. 브라우저가 `.zip` 파일을 저장합니다.

![애플리케이션 페이지의 로깅 카드. 로그 목록은 모든 로그, 시간 범위는 최근 2시간으로 설정되어 있고 다운로드 버튼이 보임](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*애플리케이션 → 로깅에서 모든 로그와 최근 2시간이 선택된 화면.*

| 문제 | 로그 목록에서 고를 항목 |
| --- | --- |
| 비행 컨트롤러 연결, 하트비트 없음, 텔레메트리 없음 | **Mavlink 관리자** |
| 카메라, 영상, 미리보기 | **카메라 서버** |
| 모뎀, 셀룰러 | **모뎀 관리자** |
| ZeroTier, Tailscale | **VPN 관리자** |
| RTK, NTRIP | **NTRIP 클라이언트** |
| 라이선스 | **라이선스 관리자** |
| 동적 DNS | **DNS 관리자** |
| 설치 | **애플리케이션 설치 프로그램** |
| 잘 모르겠음 | **모든 로그** |

로그는 관리자만 다운로드할 수 있습니다. **모든 로그 정리**는 로그 파일을 전부 삭제하며 되돌릴 수 없으니, 먼저 다운로드하세요.

## 명령줄에서 수집하기

웹 인터페이스가 열리지 않으면 SSH로 로그를 수집하세요:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

두 파일을 컴퓨터로 복사하세요. 예를 들어 `scp`를 사용할 수 있습니다.

## 지원팀에 보내기

**[support@uavmatrix.com](mailto:support@uavmatrix.com)**으로 이메일을 보내고 다음 내용을 포함하세요.

- 로그 압축 파일,
- UAVcast-Pro 버전(사이드바 맨 아래에 표시됨),
- 사용 중인 보드, OS, 비행 컨트롤러, 카메라, 모뎀,
- 기대한 결과, 실제 결과, 그리고 이 페이지들에서 이미 시도한 내용.

[UAVmatrix Discord](https://discord.gg/xwqMTXh)에서 질문할 수도 있습니다. 로그 파일은 공개적으로 올리지 마세요. IP 주소와 장치 이름이 들어 있습니다.

관련 문서: [애플리케이션 설정](https://docs.uavmatrix.com/ko/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ko/troubleshooting/collect-logs/
