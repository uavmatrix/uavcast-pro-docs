# GStreamer บน macOS

> ติดตั้ง GStreamer บน Mac ด้วย Homebrew หรือแพ็กเกจทางการ และเล่นวิดีโอ H.264 กับเสียง Opus ของโดรน UAVcast-Pro ด้วย gst-launch-1.0 พร้อมหน้าต่างขออนุญาตไฟร์วอลล์ของ macOS

GStreamer เล่นสตรีมวิดีโอของ UAVcast-Pro ในหน้าต่างจาก Terminal ใช้ทดสอบเส้นทางวิดีโอ ดูกล้องตัวที่สองควบคู่กับ QGroundControl หรือฟังเสียง ใช้ได้กับ Mac ทั้งที่ใช้ชิป Apple silicon และ Intel

## ก่อนเริ่ม

บนโดรน เพิ่มปลายทางในหน้า[สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) ด้วย IP ของ Mac เครื่องนี้ (**System Settings → Network** ใช้ที่อยู่ VPN เมื่อใช้ 4G) และเปิด **เปิดใช้วิดีโอ**

## ติดตั้ง GStreamer

**Homebrew**

```bash
brew install gstreamer
```

สูตร Homebrew รวมชุดปลั๊กอิน base, good, bad, ugly และ libav ดังนั้น `avdec_h264` จึงมีอยู่

**แพ็กเกจทางการ**

1. ดาวน์โหลดแพ็กเกจ **runtime** สำหรับ macOS จาก [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) แล้วติดตั้ง

2. เพิ่มลงใน PATH ใน Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

ตรวจการติดตั้งด้วย `gst-launch-1.0 --version` และตรวจตัวถอดรหัส H.264 ด้วย `gst-inspect-1.0 avdec_h264` (จะแสดงรายละเอียดขององค์ประกอบ ถ้าเห็น *No such element or plugin* แปลว่าไม่มี)

## เล่นวิดีโอ

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

ครั้งแรก macOS จะถามว่า `gst-launch-1.0` ได้รับอนุญาตให้รับการเชื่อมต่อเครือข่ายขาเข้าหรือไม่ เลือก **Allow** หน้าต่างจะเปิดเมื่อเฟรมหลักแรกมาถึง กด **Ctrl+C** ใน Terminal เพื่อหยุด

> **สิ่งที่คุณควรเห็น**
>
> 1. เทอร์มินัลแสดง `Setting pipeline to PLAYING ...` และรอวิดีโอ
> 2. เมื่อแพ็กเก็ตแรกมาถึง `-v` จะพิมพ์บรรทัดที่มี `caps = application/x-rtp`
> 3. หน้าต่างวิดีโอจะเปิดพร้อมภาพจากกล้อง
>
> ถ้าหยุดหลังขั้นตอนที่ 1 แสดงว่าไม่มีวิดีโอเข้ามาที่คอมพิวเตอร์นี้ ดูตารางการแก้ไขปัญหาด้านล่าง

- **กล้อง 2** ใน[dual stream](https://docs.uavmatrix.com/th/uavcast-pro/camera/multi-camera/): รันอีกครั้งด้วย `port=5601`
- **ความหน่วงต่ำ** บนลิงก์ที่ดี: แทน `rtpjitterbuffer` ด้วย `rtpjitterbuffer latency=0`
- ถ้าไม่มีหน้าต่างปรากฏทั้งที่แพ็กเก็ตมาถึง ให้แทน `autovideosink` ด้วย `osxvideosink`

## ฟังเสียง

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

เมื่อตั้ง **ฟอร์แมต** ของเสียงเป็น [AAC](https://docs.uavmatrix.com/th/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

เสียงต้องเปิด **เสียง** และ **ส่งเสียงไปยังสถานีภาคพื้นดิน** ในหน้า **กล้อง** ของโดรน

## การแก้ไขปัญหา

| ข้อความหรืออาการ | วิธีแก้ |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: รัน `brew doctor` แพ็กเกจทางการ: เพิ่มโฟลเดอร์ `bin` ของเฟรมเวิร์กลงใน PATH ตามที่แสดงข้างบน |
| *no element "avdec_h264"* | ปลั๊กอิน libav หายไป ติดตั้งใหม่ด้วย Homebrew หรือติดตั้งแพ็กเกจรันไทม์ทางการฉบับเต็ม |
| ทำงานได้ แต่ไม่มีหน้าต่าง | ไม่มีอะไรเข้ามา ตรวจ IP ปลายทาง **เปิดใช้วิดีโอ** และว่าคุณอนุญาตการเชื่อมต่อขาเข้าแล้ว (**System Settings → Network → Firewall → Options**) |
| bind error ตอนเริ่ม | QGroundControl หรือ GStreamer ตัวอื่นใช้พอร์ตนี้อยู่แล้ว ปิดโปรแกรมนั้น |

Source: https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-macos/
