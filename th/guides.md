# คู่มือ

> คู่มือทีละขั้นตอนสำหรับ UAVcast-Pro บินผ่าน 4G การเข้าถึงระยะไกลด้วย VPN สถานีภาคพื้นดินหลายแห่ง RTK ผ่าน NTRIP กล้องสองตัว และการนำโดรนเข้าฝูง

คู่มือแบบครบขั้นตอนที่รวมหลายฟีเจอร์เข้าด้วยกันเพื่อให้งานจริงสำเร็จ แต่ละคู่มือบอกสิ่งที่ต้องเตรียมไว้ก่อน และจบด้วยการตรวจสอบว่าใช้งานได้

## การเชื่อมต่อ

[บินนอกระยะสายตาผ่าน 4Gโมเด็ม VPN ของ Fleet Manager เทเลเมทรี และวิดีโอ ส่งไปยัง QGroundControl หรือ Mission Planner.](https://docs.uavmatrix.com/th/guides/bvlos-4g/)[การเข้าถึงระยะไกลด้วย Tailscaleเข้าถึงโดรนผ่าน tailnet ของคุณทาง LTE โดยไม่ต้องทำ port forwarding.](https://docs.uavmatrix.com/th/guides/remote-access-tailscale/)[ส่งสตรีมไปยังสถานีภาคพื้นดินหลายแห่งนักบิน ผู้ควบคุมสัมภาระ และผู้สังเกตการณ์แบบอ่านอย่างเดียว ใช้โดรนลำเดียวกัน.](https://docs.uavmatrix.com/th/guides/multiple-ground-stations/)

## การระบุตำแหน่งและวิดีโอ

[RTK ผ่าน 4G ด้วยเซิร์ฟเวอร์ NTRIPค่าแก้ RTCM3 จากเซิร์ฟเวอร์ส่งไปยังตัวควบคุมการบินเพื่อให้ได้ RTK Fixed.](https://docs.uavmatrix.com/th/guides/rtk-ntrip-caster/)[กล้องสองตัว: สลับด้วย RC หรือสตรีมคู่สลับกล้องจากเครื่องส่งสัญญาณ หรือสตรีมทั้งสองกล้องพร้อมกัน.](https://docs.uavmatrix.com/th/guides/dual-camera-rc-switching/)[รับวิดีโอในสถานีภาคพื้นดินMission Planner, QGroundControl, GStreamer บน Windows, Linux และ macOS, Android, VLC และ RTSP.](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/)[บันทึกการบินและตรวจดูย้อนหลังวิดีโอและเทเลเมทรีบนโดรน เล่นซ้ำบนไทม์ไลน์เดียว.](https://docs.uavmatrix.com/th/guides/recording-flight-review/)

## ฝูงโดรน

[นำฝูงโดรนเข้าสู่ Fleet Managerไลเซนส์ การตั้งชื่อ การจับคู่ VPN ขององค์กร และการผูกสตรีมสำหรับโดรนมากกว่า 20 ลำ.](https://docs.uavmatrix.com/th/guides/fleet-onboarding/)

มีปัญหาใช่ไหม เริ่มที่ [การแก้ไขปัญหา](https://docs.uavmatrix.com/th/troubleshooting/)

Source: https://docs.uavmatrix.com/th/guides/
