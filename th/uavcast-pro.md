# UAVcast-Pro

> คู่มืออ้างอิงของเว็บอินเทอร์เฟซ UAVcast-Pro: แดชบอร์ด ตัวควบคุมการบิน แผนที่การบิน สถานีภาคพื้น กล้อง โมเด็ม VPN การจับคู่ Fleet Manager ผู้ใช้ และการตั้งค่า

ส่วนนี้อธิบายทุกหน้าของเว็บอินเทอร์เฟซ UAVcast-Pro เรียงตามลำดับในแถบด้านข้างของแอป แต่ละหน้าบอกว่าหน้าจอนั้นใช้ทำอะไร ตั้งค่าอย่างไร และแสดงทุกการตั้งค่าพร้อมค่าเริ่มต้น เพิ่งเริ่มใช้ UAVcast-Pro ใช่ไหม เริ่มที่[เริ่มต้นอย่างรวดเร็ว](https://docs.uavmatrix.com/th/get-started/quick-start/)

## การปฏิบัติงาน

[แดชบอร์ดสุขภาพของตัวควบคุมการบิน GPS ลิงก์ วิดีโอ และพลังงาน ในภาพเดียว](https://docs.uavmatrix.com/th/uavcast-pro/dashboard/)[สตรีมข้อมูลแดชบอร์ดสดแบบกำหนดเองสำหรับค่า MAVLink หรือค่าเซนเซอร์ใดก็ได้](https://docs.uavmatrix.com/th/uavcast-pro/data-streams/)[ตัวควบคุมการบินการเชื่อมต่อ USB หรือ UART พร้อมตรวจหาพอร์ตและอัตราบอดอัตโนมัติ NTRIP/RTK และอินเจกเตอร์](https://docs.uavmatrix.com/th/uavcast-pro/flight-controller/)[แผนที่การบินแผนที่สด HUD ในห้องนักบิน อาร์ม/ปลดอาร์ม โหมด ภารกิจ วิทยุ ตัวตรวจสอบ และการวิเคราะห์บันทึก](https://docs.uavmatrix.com/th/uavcast-pro/flight-map/)[สถานีภาคพื้นและวิดีโอปลายทาง พร้อมขั้นตอนการตั้งค่า Mission Planner, QGroundControl, GStreamer, Android และ VLC ทีละขั้น](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/)

## การเชื่อมต่อ

[โมเด็มโมเด็ม 4G/LTE แบบ HiLink และแบบทั่วไป พร้อม APN อัตโนมัติ](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/cellular-modem/)[เครือข่ายส่วนตัวเสมือน (VPN)เครือข่าย Tailscale หรือ ZeroTier ของคุณเอง เพื่อให้เทเลเมทรีและวิดีโอทำงานผ่าน 4G](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/vpn/)[Dynamic DNSทำให้ชื่อโฮสต์ชี้ไปยัง IP สาธารณะของโดรนอยู่เสมอ](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/dynamic-dns/)[เครือข่ายอินเทอร์เฟซ และลำดับความสำคัญระหว่าง Wi-Fi กับโมเด็ม](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/networks/)

## สื่อ

[การตั้งค่ากล้องกล้อง CSI และ USB ความละเอียด บิตเรต และวิดีโอ H.264 ความหน่วงต่ำผ่าน UDP](https://docs.uavmatrix.com/th/uavcast-pro/camera/)[กล้องสองตัวการสลับด้วยช่อง RC หรือสตรีมคู่](https://docs.uavmatrix.com/th/uavcast-pro/camera/multi-camera/)[เสียงเสียงจากไมโครโฟนในภาพตัวอย่างและส่งไปยังสถานีภาคพื้น](https://docs.uavmatrix.com/th/uavcast-pro/camera/audio/)[การบันทึกบันทึกวิดีโอและเทเลเมทรีบนโดรน พร้อมการทบทวนการบิน](https://docs.uavmatrix.com/th/uavcast-pro/camera/recordings/)

## การจัดการ

[การจัดการฝูงบินจับคู่โดรนกับ UAVmatrix Fleet Manager](https://docs.uavmatrix.com/th/uavcast-pro/fleet-pairing/)[ผู้ใช้การเข้าสู่ระบบของผู้ดูแลระบบและผู้ใช้แบบอ่านอย่างเดียว](https://docs.uavmatrix.com/th/uavcast-pro/users/)[แอปพลิเคชันพอร์ต ภาษา บันทึกสำหรับฝ่ายซัพพอร์ต การสำรองและกู้คืนฐานข้อมูล](https://docs.uavmatrix.com/th/uavcast-pro/application-settings/)

## พอร์ตโดยสรุป

| พอร์ต | ทิศทาง | ใช้สำหรับ |
| --- | --- | --- |
| TCP 80 | เบราว์เซอร์ → โดรน | เว็บอินเทอร์เฟซ (ปรับได้) และอินเจกเตอร์ HTTP |
| UDP 14550 | โดรน → สถานีภาคพื้น | เทเลเมทรี MAVLink (ต่อปลายทาง ปรับได้) |
| UDP 5600 | โดรน → สถานีภาคพื้น | วิดีโอ กล้อง 1 (ต่อปลายทาง ปรับได้) |
| UDP 5601 | โดรน → สถานีภาคพื้น | วิดีโอ กล้อง 2 เมื่อใช้สตรีมคู่ (ค่าเริ่มต้นคือ พอร์ตวิดีโอ + 1) |
| UDP 5602 | โดรน → สถานีภาคพื้น | เสียง (พอร์ตวิดีโอ + 2) |
| TCP 8889, UDP 8189 | เบราว์เซอร์ → โดรน | ภาพตัวอย่างสด (การส่งสัญญาณและสื่อของ WebRTC) |
| TCP 8883 | โดรน → Fleet Manager | การเชื่อมต่อ Fleet Manager (MQTT บน TLS) |
| TCP 2101 | โดรน → เซิร์ฟเวอร์ NTRIP (caster) | การแก้ไข RTK (พอร์ตของเซิร์ฟเวอร์) |
| UDP 14600 | เซนเซอร์ → โดรน | อินเจกเตอร์ UDP (ค่าเริ่มต้น ปรับได้) |

Source: https://docs.uavmatrix.com/th/uavcast-pro/
