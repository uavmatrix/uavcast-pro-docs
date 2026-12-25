# GStreamer บน Linux

> ติดตั้ง GStreamer บน Ubuntu, Debian หรือ Fedora และเล่นวิดีโอ H.264 กับเสียง Opus ของโดรน UAVcast-Pro ด้วย gst-launch-1.0 รวมกล้องตัวที่สอง ความหน่วงต่ำ และ ufw

GStreamer เล่นสตรีมวิดีโอของ UAVcast-Pro ในหน้าต่างด้วยคำสั่งเดียว ใช้ทดสอบเส้นทางวิดีโอ ดูกล้องตัวที่สอง หรือฟังเสียง ใช้ได้กับ Linux บนเดสก์ท็อปทุกตัว รวมถึง Raspberry Pi ที่ใช้เป็นสถานีภาคพื้น

## ก่อนเริ่ม

บนโดรน เพิ่มปลายทางในหน้า[สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) ด้วย IP ของคอมพิวเตอร์เครื่องนี้ (`ip -4 addr` ใช้ที่อยู่ VPN เมื่อใช้ 4G) และเปิด **เปิดใช้วิดีโอ**

## ติดตั้ง GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` ให้ตัวถอดรหัส H.264 (`avdec_h264`) ถ้าไม่มีแพ็กเกจนี้ คำสั่งด้านล่างจะล้มเหลว

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

ที่เก็บแพ็กเกจของ Fedora ไม่รวมการรองรับ H.264 ส่วนใหญ่เพราะเหตุผลด้านสิทธิบัตร ดังนั้น `avdec_h264` อาจยังหายไปหลังติดตั้ง ถ้าการตรวจด้านล่างล้มเหลว ให้เปิดใช้ [RPM Fusion](https://rpmfusion.org/) และทำตามคู่มือมัลติมีเดียเพื่อรับไลบรารีโคเดคครบชุด

ตรวจว่ามีตัวถอดรหัส H.264:

```bash
gst-inspect-1.0 avdec_h264
```

คำสั่งจะแสดงรายละเอียดขององค์ประกอบ (element) ถ้าเห็น *No such element or plugin* แสดงว่าไม่มีตัวถอดรหัส

## เล่นวิดีโอ

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

หน้าต่างจะเปิดเมื่อเฟรมหลักแรกมาถึง กด **Ctrl+C** เพื่อหยุด

> **สิ่งที่คุณควรเห็น**
>
> 1. เทอร์มินัลแสดง `Setting pipeline to PLAYING ...` และรอวิดีโอ
> 2. เมื่อแพ็กเก็ตแรกมาถึง `-v` จะพิมพ์บรรทัดที่มี `caps = application/x-rtp`
> 3. หน้าต่างวิดีโอจะเปิดพร้อมภาพจากกล้อง
>
> ถ้าหยุดหลังขั้นตอนที่ 1 แสดงว่าไม่มีวิดีโอเข้ามาที่คอมพิวเตอร์นี้ ดูตารางการแก้ไขปัญหาด้านล่าง

- **กล้อง 2** ใน[dual stream](https://docs.uavmatrix.com/th/uavcast-pro/camera/multi-camera/): รันอีกครั้งด้วย `port=5601`
- **ความหน่วงต่ำ** บนลิงก์ที่ดี: แทน `rtpjitterbuffer` ด้วย `rtpjitterbuffer latency=0` บน 4G ให้คงค่าเริ่มต้นไว้

## ฟังเสียง

เมื่อเปิด **ส่งเสียงไปยังสถานีภาคพื้นดิน** เสียงจะมาถึงที่ พอร์ตวิดีโอ + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

เมื่อตั้ง **ฟอร์แมต** ของเสียงเป็น [AAC](https://docs.uavmatrix.com/th/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## ไฟร์วอลล์

การกระจาย Linux บนเดสก์ท็อปส่วนใหญ่ไม่บล็อก UDP ขาเข้า ถ้า `ufw` ทำงานอยู่:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## การแก้ไขปัญหา

| ข้อความหรืออาการ | วิธีแก้ |
| --- | --- |
| *no element "avdec_h264"* | ติดตั้ง `gstreamer1.0-libav` |
| *no element "rtph264depay"* | ติดตั้ง `gstreamer1.0-plugins-good` |
| ทำงานได้ แต่ไม่มีหน้าต่าง | ไม่มีอะไรเข้ามา ตรวจ IP ปลายทางบนโดรน **เปิดใช้วิดีโอ** และไฟร์วอลล์ คำสั่ง `sudo tcpdump -ni any udp port 5600` แสดงว่าแพ็กเก็ตถึงคอมพิวเตอร์หรือไม่ |
| bind error ตอนเริ่ม | โปรแกรมอื่น (QGroundControl หรือ GStreamer อีกตัว) ใช้พอร์ตนี้อยู่ ปิดโปรแกรมนั้น |
| หน้าต่างเปิด แต่ภาพเป็นลายเบลอสีเทา | แพ็กเก็ตสูญหาย ลดบิตเรตบนโดรน และตั้ง **อัตราการกู้คืนสตรีม** เป็น 15–30 เฟรม |

Source: https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-linux/
