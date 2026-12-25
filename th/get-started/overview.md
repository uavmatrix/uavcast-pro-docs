# UAVcast-Pro คืออะไร?

> UAVcast-Pro เปลี่ยน Raspberry Pi หรือคอมพิวเตอร์ Linux บนโดรนให้เป็นลิงก์ 4G/LTE สำหรับเทเลเมทรี MAVLink และวิดีโอ H.264 ดูวิธีทำงานร่วมกับ Fleet Manager

UAVcast-Pro คือซอฟต์แวร์สำหรับคอมพิวเตอร์ร่วมบนโดรน ซึ่งมักเป็น Raspberry Pi โปรแกรมนี้อ่าน MAVLink จากตัวควบคุมการบิน MAVLink ตัวใดก็ได้ (ArduPilot หรือ PX4) สตรีมวิดีโอ H.264 จากกล้องหนึ่งหรือสองตัว แล้วส่งทั้งสองอย่างไปยังสถานีควบคุมภาคพื้นของคุณผ่าน Wi-Fi, Ethernet หรือโมเด็ม 4G/LTE คุณตั้งค่าและติดตามสถานะจากเว็บอินเทอร์เฟซที่ทำงานอยู่บนโดรน

UAVmatrix Fleet Manager คือแดชบอร์ดบนคลาวด์ที่ใช้คู่กัน เมื่อจับคู่โดรนที่รัน UAVcast-Pro กับ Fleet Manager คุณจะเห็นฝูงทั้งหมดบนแผนที่เดียว เปิดเทอร์มินัลระยะไกล วางแผนภารกิจ และส่งวิดีโอกับเทเลเมทรีไปยังสถานีภาคพื้นได้โดยไม่ต้องตั้งค่า port forwarding Fleet Manager รวมอยู่กับทุกไลเซนส์ UAVcast-Pro

## ระบบเชื่อมต่อกันอย่างไร

```text
 ตัวควบคุมการบิน ──USB/UART──►  คอมพิวเตอร์ร่วมที่รัน UAVcast-Pro
 (ArduPilot, PX4)                  │  เราเตอร์ MAVLink, เซิร์ฟเวอร์กล้อง, โมเด็ม,
 กล้อง ──CSI/USB────────────►      │  VPN, ไคลเอนต์ NTRIP, ตัวบันทึก, เว็บ UI
                                   │
                                   ├── UDP 14550 (เทเลเมทรี) ─┐
                                   ├── UDP 5600  (วิดีโอ)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   ผ่าน LAN, VPN หรือ 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (ไม่บังคับ)
```

- **บนโดรน**: UAVcast-Pro ใช้พอร์ตอนุกรมของตัวควบคุมการบินแต่เพียงผู้เดียว และส่งต่อ MAVLink ไปยังสถานีภาคพื้นทุกแห่งที่คุณเพิ่มเข้ามา เซิร์ฟเวอร์กล้องเข้ารหัส H.264 และส่ง RTP ผ่าน UDP ไปยังสถานีภาคพื้นชุดเดียวกัน จะไม่มีการรอรับการเชื่อมต่อเทเลเมทรีขาเข้า เว้นแต่คุณจะเพิ่มไว้
- **ระหว่างโดรนกับพื้นดิน**: ในเครือข่ายท้องถิ่น IP ของสถานีภาคพื้นก็เพียงพอ แต่ผ่าน 4G โดรนไม่มีที่อยู่สาธารณะ คุณจึงต้องให้ทั้งสองปลายอยู่ใน VPN [VPN ของ Fleet Manager](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/vpn/) ซึ่งรวมอยู่กับทุกไลเซนส์ จะจัดการเรื่องนี้ให้คุณ และ UAVcast-Pro ยังเข้าร่วมเครือข่าย Tailscale หรือ ZeroTier ของคุณเองได้ด้วย
- **บนคลาวด์**: เมื่อจับคู่แล้ว โดรนจะคงการเชื่อมต่อ MQTT ขาออกที่ตรวจสอบด้วยใบรับรองไว้กับ Fleet Manager ดู [จับคู่โดรนกับ Fleet Manager](https://docs.uavmatrix.com/th/uavcast-pro/fleet-pairing/)

## สิ่งที่คุณทำได้

| พื้นที่ | สิ่งที่ทำ | หน้า |
| --- | --- | --- |
| เทเลเมทรี | ตรวจหาพอร์ตและ baud rate ของตัวควบคุมการบินอัตโนมัติ ส่งต่อ MAVLink ไปยังสถานีภาคพื้นได้ไม่จำกัดจำนวน และมีปลายทางแบบอ่านอย่างเดียวเป็นตัวเลือก | [ตัวควบคุมการบิน](https://docs.uavmatrix.com/th/uavcast-pro/flight-controller/), [สถานีควบคุมภาคพื้น](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) |
| วิดีโอ | กล้อง CSI และ USB ของ Raspberry Pi, กล้องสองตัวพร้อมการสลับด้วย RC หรือ dual stream, เสียง, ไปป์ไลน์ GStreamer แบบกำหนดเอง | [กล้องและวิดีโอ](https://docs.uavmatrix.com/th/uavcast-pro/camera/) |
| การบันทึก | บันทึกวิดีโอและเทเลเมทรีของแต่ละเที่ยวบินบนโดรน พร้อมตัวเล่นสำหรับตรวจดูการบินย้อนหลัง | [การบันทึก](https://docs.uavmatrix.com/th/uavcast-pro/camera/recordings/) |
| แผนที่การบิน | แผนที่สด HUD ในห้องนักบิน อาร์ม/ปลดอาร์ม RTL และ loiter (วนอยู่กับที่) ตัวจัดการภารกิจ MAVLink inspector และวิเคราะห์บันทึก | [แผนที่การบิน](https://docs.uavmatrix.com/th/uavcast-pro/flight-map/) |
| การเชื่อมต่อ | โมเด็ม 4G/LTE ที่หา APN ให้อัตโนมัติ VPN ของ Fleet Manager หรือเครือข่าย Tailscale หรือ ZeroTier ของคุณเอง Dynamic DNS และการเลือกความสำคัญระหว่าง Wi-Fi กับโมเด็ม | [การเชื่อมต่อ](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/) |
| RTK | ไคลเอนต์ NTRIP ที่ส่งการแก้ไข RTCM3 ไปยังตัวควบคุมการบิน | [NTRIP / RTK](https://docs.uavmatrix.com/th/uavcast-pro/flight-controller/ntrip-rtk/) |
| ข้อมูลแบบกำหนดเอง | ส่งข้อมูลจากเซ็นเซอร์และสคริปต์เข้าสู่ MAVLink และแสดงเป็นกราฟ | [อินเจกเตอร์](https://docs.uavmatrix.com/th/uavcast-pro/flight-controller/injectors/), [สตรีมข้อมูล](https://docs.uavmatrix.com/th/uavcast-pro/data-streams/) |

## สิ่งที่คุณต้องมี

- คอมพิวเตอร์ร่วม Linux 64 บิต (arm64 หรือ amd64) Raspberry Pi 3, 4, 5 และ Zero 2 W เป็นตัวเลือกที่พบบ่อย มินิพีซี x86 ก็ใช้ได้ และตั้งแต่ UAVcast-Pro 6.5.3 ก็รองรับ NVIDIA Jetson, Orange Pi และบอร์ด arm64 อื่น ดู [ข้อกำหนดฮาร์ดแวร์](https://docs.uavmatrix.com/th/get-started/hardware-requirements/)
- ตัวควบคุมการบิน MAVLink คือ ArduPilot หรือ PX4 ปุ่มโหมดการบินใช้ชื่อโหมดของ ArduPilot
- ไลเซนส์ UAVcast-Pro จาก[ร้าน UAVmatrix](https://uavmatrix.com/products/) ดู [ไลเซนส์และการเปิดใช้งาน](https://docs.uavmatrix.com/th/get-started/license-activation/)
- สำหรับการบินที่อยู่นอกระยะ Wi-Fi: โมเด็ม 4G/LTE และซิมที่มีแพ็กเกจข้อมูล

## ขั้นตอนถัดไป

[เริ่มต้นอย่างรวดเร็วจาก Raspberry Pi ใหม่ไปจนถึงเทเลเมทรีและวิดีโอใน Mission Planner หรือ QGroundControl](https://docs.uavmatrix.com/th/get-started/quick-start/)[ติดตั้ง UAVcast-Proคำสั่งเดียวบน Raspberry Pi OS, Debian หรือ Ubuntu (arm64 และ amd64)](https://docs.uavmatrix.com/th/get-started/installation/)[เปิดใช้งานไลเซนส์เปิดใช้งานบนอุปกรณ์ ตรวจช่องอุปกรณ์ และย้ายไลเซนส์ไปยังฮาร์ดแวร์ใหม่](https://docs.uavmatrix.com/th/get-started/license-activation/)

Source: https://docs.uavmatrix.com/th/get-started/overview/
