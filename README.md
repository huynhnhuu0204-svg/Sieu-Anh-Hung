#  ĐẤU TRƯỜNG DIỆT RỒNG – SIÊU ANH HÙNG

> **Một cuộc chiến sinh tồn giữa người anh hùng và Rồng Già. Bạn có đủ sức mạnh để trở thành Dũng sĩ diệt Rồng?**

## 1. Giới thiệu dự án

**Đấu Trường Diệt Rồng** là trò chơi chiến đấu 2D được xây dựng bằng HTML, CSS và JavaScript. Người chơi hóa thân thành một anh hùng, trực tiếp điều khiển nhân vật di chuyển, né tránh và tấn công để đối đầu với Rồng Già trong một trận chiến sinh tồn.

Dự án được thực hiện nhằm vận dụng kiến thức JavaScript vào xây dựng một trò chơi tương tác trên trình duyệt, kết hợp xử lý sự kiện, quản lý trạng thái nhân vật, tính toán sát thương và hiệu ứng hoạt ảnh.

## 2. Demo trò chơi

- **Tên trò chơi:** Đấu Trường Diệt Rồng
- **Thể loại:** Hành động – Chiến đấu
- **Nền tảng:** Trình duyệt Web
- **Ngôn ngữ:** JavaScript
- **Giao diện:** HTML, CSS

## 3. Nhân vật trong trò chơi

| Nhân vật | Vai trò | Máu ban đầu |
|---|---|---:|
| Huỳnh Thị Huỳnh Như | Anh hùng – Thợ Săn | 200 HP |
| Rồng Già | Đối thủ – Rồng | 600 HP |

Người chơi điều khiển nhân vật Thợ Săn đối đầu với Rồng Già. Mỗi nhân vật có các chỉ số sức mạnh, tốc độ né tránh và tỷ lệ chí mạng riêng.

## 4. Chức năng chính

- **Điều khiển nhân vật:** Di chuyển lên, xuống, trái, phải trong đấu trường.
- **Tấn công:** Người chơi chủ động thực hiện đòn đánh vào Rồng Già.
- **Hệ thống sát thương:** Tính toán lượng sát thương dựa trên chỉ số sức mạnh.
- **Đánh chí mạng (Critical):** Tạo sát thương gấp 3 lần đòn đánh thông thường theo tỷ lệ ngẫu nhiên.
- **Né tránh (Dodge):** Cả anh hùng và rồng đều có khả năng né đòn.
- **Thanh máu (HP):** Hiển thị lượng máu còn lại của hai nhân vật theo thời gian thực.
- **Hiệu ứng chiến đấu:** Bao gồm hiệu ứng chém, phun lửa, rung đấu trường, nhân vật bị thương và thông báo sát thương.
- **Đánh lại (Reset):** Khôi phục máu, vị trí và trạng thái nhân vật để bắt đầu trận đấu mới.
- **Kết quả trận đấu:** Hiển thị thông báo chiến thắng hoặc thất bại khi một trong hai nhân vật hết máu.

## 5. Hướng dẫn chơi

| Phím / Nút | Chức năng |
|---|---|
| W | Di chuyển lên |
| A | Di chuyển sang trái |
| S | Di chuyển xuống |
| D | Di chuyển sang phải |
| Space | Tấn công |
| Nút Tấn Công | Thực hiện đòn đánh |
| Nút Đánh Lại | Bắt đầu trận đấu mới |

**Mục tiêu:** Đánh bại Rồng Già bằng cách sử dụng các đòn tấn công, kết hợp di chuyển và né tránh để bảo vệ lượng máu của bản thân.

- **CHIẾN THẮNG:** Khi máu của Rồng Già giảm về 0.
- **THẤT BẠI:** Khi máu của anh hùng giảm về 0.

## 6. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| HTML5 | Xây dựng cấu trúc giao diện trò chơi |
| CSS3 | Thiết kế đấu trường, thanh máu, nhân vật và hiệu ứng |
| JavaScript | Xử lý logic chiến đấu, điều khiển, sát thương và tương tác |
| Git & GitHub | Quản lý mã nguồn và lưu trữ dự án |
| GitHub Pages | Triển khai trò chơi trên nền tảng Web |

## 7. Cấu trúc dự án

```text
Sieu-Anh-Hung/
│
├── index.html              # Giao diện và logic trò chơi
├── anhhung.js              # Bài tập JavaScript về nhân vật và chiến đấu
│
├── Background.jpg          # Hình nền đấu trường
├── Tho_san.jpg             # Hình ảnh anh hùng
├── rong.jpg                # Hình ảnh Rồng Già
├── goc_nghien_rong.jpg      # Hình ảnh rồng
├── Batman_chay_xee.jpg     # Hình ảnh Batman
├── Batman_dang_dung.jpg    # Hình ảnh Batman
│
└── .gitattributes          # Cấu hình thuộc tính Git
```

## 8. Cách chạy trò chơi

**Cách 1: Chạy trực tiếp trên máy tính**

1. Tải hoặc Clone repository về máy.
2. Mở thư mục dự án.
3. Mở file `index.html` bằng trình duyệt Chrome, Edge hoặc Firefox.
4. Bắt đầu điều khiển nhân vật và chiến đấu.

**Cách 2: Chơi trực tuyến**

Truy cập trò chơi thông qua đường dẫn GitHub Pages sau khi dự án được triển khai:

[Đấu Trường Diệt Rồng – GitHub Pages](https://huynhnhuu0204-svg.github.io/Sieu-Anh-Hung/)

## 9. Mục tiêu học tập

Thông qua dự án, người thực hiện có cơ hội vận dụng và thực hành các kiến thức:

- Khai báo và sử dụng biến, đối tượng và hàm trong JavaScript.
- Sử dụng điều kiện và các phép toán để xử lý logic.
- Xử lý sự kiện bàn phím và sự kiện nhấn nút.
- Sử dụng `Math.random()` để tạo các tình huống chiến đấu ngẫu nhiên.
- Quản lý trạng thái nhân vật và cập nhật giao diện DOM.
- Kết hợp HTML, CSS và JavaScript để xây dựng trò chơi tương tác.

## 10. Tác giả

**Huỳnh Thị Huỳnh Như**

Dự án thực hành JavaScript – Game Đấu Trường Diệt Rồng.

---

⚔️ **Hãy bước vào đấu trường, chiến đấu với Rồng Già và khẳng định bản lĩnh của một anh hùng!**
