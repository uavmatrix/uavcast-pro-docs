# 용어집

> UAVcast-Pro와 Fleet Manager 문서에 나오는 용어를 쉽게 설명합니다: MAVLink, GCS, 하트비트, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

지면 위 고도(AGL, 여기서는 이륙 지점 기준)와 평균 해수면 위 고도(AMSL)입니다. UAVcast-Pro는 v6.5.0부터 REL과 MSL 대신 이 용어를 사용합니다.

### APN (액세스 포인트 이름)

이동통신 모뎀이 연결되는 이동통신사 게이트웨이의 이름입니다. **액세스 포인트 이름 (APN, 선택 사항)** 칸이 비어 있으면 UAVcast-Pro가 자동으로 감지합니다.

### ArduPilot

멀티콥터, 비행기, VTOL, 로버, 보트용 오픈소스 오토파일럿 펌웨어입니다. UAVcast-Pro는 ArduPilot과 PX4 같은 다른 MAVLink 비행 컨트롤러 모두와 동작합니다. 비행 모드 버튼은 ArduPilot의 모드 이름을 사용합니다.

### 인증 키

브라우저 없이 장치를 테일넷에 로그인시키는 Tailscale 키입니다. Fleet Manager는 인증 키를 사용해 지상국을 조직의 VPN에 참여시킵니다.

### 비트레이트

영상 인코더가 1초에 만들어 내는 비트 수입니다. 여유를 두고 연결의 업링크 용량 안에 들어가야 합니다.

### CSI 카메라

Raspberry Pi의 리본 케이블 커넥터에 연결하는 카메라입니다(예: Camera Module 3).

### 대상

UAVcast-Pro의 **지상국** 아래에 있는 지상국 항목 하나입니다. 텔레메트리 포트와 영상 포트를 가진 IP 주소를 뜻합니다.

### 듀얼 스트림

카메라 두 대의 영상을 두 개의 영상 포트로 지상국에 동시에 스트리밍하는 것입니다.

### Fleet Manager

한 조직 안의 여러 UAVcast-Pro 드론을 모니터링하고 제어하는 UAVmatrix 웹 대시보드입니다.

### GCS (지상국)

드론을 모니터링하고 명령을 내리는 데 쓰는 소프트웨어와 그 소프트웨어가 실행되는 컴퓨터입니다. 예: QGroundControl, Mission Planner, MAVProxy.

### GCS 페일세이프

지상국의 신호가 끊기면 드론이 스스로 행동하게 만드는 비행 컨트롤러 설정입니다(복귀, 착륙, LOITER).

### GGA

위치를 담은 NMEA 문장입니다. VRS와 가장 가까운 마운트포인트를 쓰는 NTRIP 캐스터는 위치에 맞는 보정 데이터를 계산하려면 이 문장이 필요합니다.

### H.264

UAVcast-Pro가 보내는 영상 압축 형식입니다. 흔히 쓰는 지상국은 모두 디코딩할 수 있습니다.

### 하트비트

비행 컨트롤러가 “여기 있습니다”라고 알리려고 약 1초에 한 번 보내는 MAVLink 메시지입니다. *하트비트 없음*은 링크에 읽을 수 있는 MAVLink가 없다는 뜻입니다.

### HiLink 모뎀

내장 라우터가 있는 USB 모뎀입니다. 스스로 연결되며, Linux에는 네트워크 어댑터로 보입니다.

### 인젝터

직접 가진 센서 값을 MAVLink `NAMED_VALUE_FLOAT` 메시지로 바꾸는 UAVcast-Pro 수신기입니다(HTTP, UDP 또는 시리얼).

### 키프레임

디코더가 그 지점부터 시작할 수 있는 완전한 영상 프레임입니다. 키프레임을 더 자주 넣으면 패킷 손실에서 더 빨리 복구됩니다. **스트림 복구 속도**에서 설정합니다.

### MAVLink

비행 컨트롤러와 지상국 사이의 메시지 프로토콜입니다.

### 마운트포인트

NTRIP 캐스터에 있는 이름이 붙은 보정 데이터 스트림입니다. 보통 기준국 하나나 VRS 서비스 하나와 연결되어 있습니다.

### MQTT

드론이 Fleet Manager와 통신할 때 쓰는 메시지 프로토콜입니다. 포트 8883에서 TLS로 암호화됩니다.

### NTRIP / NTRIP 캐스터

인터넷으로 GNSS 보정 데이터를 스트리밍하기 위한 프로토콜이자 서버입니다.

### 페어링 코드

드론을 Fleet Manager에 연결할 때 UAVcast-Pro가 표시하는 8자리 코드입니다. 5분 동안 유효하며 한 번만 쓸 수 있습니다.

### 읽기 전용 (대상)

텔레메트리는 받지만 기체의 어떤 것도 바꿀 수 없는 지상국 대상입니다. 이 대상에서 보내는 명령, 모드 변경, 파라미터와 미션 쓰기는 모두 차단됩니다. UAVcast-Pro 6.5.3부터 적용됩니다. 이전 버전에서는 읽기 전용이 파라미터 쓰기를 차단하지 않습니다.

### 읽기 전용 (사용자)

페이지는 볼 수 있지만 설정을 바꾸거나 드론을 제어할 수 없는 UAVcast-Pro 사용자 역할입니다.

### RTCM3

GNSS 보정 데이터의 표준 메시지 형식입니다.

### RTK, RTK Float, RTK Fixed

보정 데이터를 사용하는 실시간 이동 측위입니다. Float는 근사 해이고, Fixed는 센티미터 수준의 해입니다.

### RTP / UDP

UAVcast-Pro가 영상과 텔레메트리에 쓰는 전송 방식입니다. 빠르고 재전송이 없어서 지연 시간이 짧게 유지됩니다.

### SERIALx_PROTOCOL / SERIALx_BAUD

시리얼 포트가 사용할 프로토콜(2 = MAVLink2)과 속도를 정하는 ArduPilot 파라미터입니다.

### 스트림 바인딩

Fleet Manager에서 드론 하나의 영상과 텔레메트리를, 자체 포트를 써서 지상국 하나로 보내는 링크입니다.

### sysid / compid

MAVLink 시스템 ID(어느 기체인지)와 컴포넌트 ID(기체의 어느 부분인지)입니다. 비행 컨트롤러는 보통 sysid 1, compid 1입니다.

### 테일넷

개인용 Tailscale 네트워크입니다.

### Tailscale

WireGuard 기반의 VPN입니다. UAVcast-Pro는 사용자의 테일넷이나 Fleet Manager 조직 네트워크에 참여할 수 있습니다.

### UAVnet

uavnet.uavmatrix.com에서 호스팅되는 UAVmatrix의 ZeroTier 네트워크 컨트롤러입니다. Fleet Manager VPN으로 대체하기 위해 서비스가 종료되는 중입니다. 기존 사용자는 Fleet Manager로 옮기세요.

### VRS (가상 기준국)

여러 기준국 네트워크에서 내 위치의 보정 데이터를 계산해 주는 보정 서비스입니다. GGA 상향 전송이 필요합니다.

### ZeroTier

피어 투 피어(P2P) 방식의 VPN입니다. UAVcast-Pro는 직접 운영하는 ZeroTier 네트워크에 참여할 수 있습니다.

Source: https://docs.uavmatrix.com/ko/reference/glossary/
