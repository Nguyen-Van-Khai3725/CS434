# SƠ ĐỒ TUẦN TỰ (SEQUENCE DIAGRAMS)
## CÁC LUỒNG THỰC THI CHÍNH

### 1. Luồng Gợi ý món yêu thích (Mục 2.4.17)
```mermaid
sequenceDiagram
    autonumber
    actor KH as Khách hàng
    participant UI as Giao diện Khách hàng (React)
    participant C as DieuKhienSanPham
    participant DB as Cơ sở dữ liệu (MySQL)

    KH->>UI: Truy cập trang chủ / Gợi ý món
    UI->>C: GET /api/products/recommendations (JWT Token)
    C->>DB: Truy vấn lịch sử đơn hàng của MaNguoiDung
    DB-->>C: Trả về danh sách món & danh mục đã đặt gần nhất
    alt Khách có lịch sử đặt món
        C->>DB: Lấy món cùng danh mục điểm đánh giá cao & chưa đặt gần đây
        DB-->>C: Trả về danh sách món đề xuất
        C->>DB: Lưu/Cập nhật kết quả vào bảng GoiYMonAn
    else Khách mới / Chưa có lịch sử
        C->>DB: Lấy top 5 món có lượt đặt nhiều nhất hệ thống
        DB-->>C: Trả về danh sách món hot trending
    end
    C-->>UI: 200 OK (Danh sách món gợi ý + Lý do gợi ý)
    UI-->>KH: Hiển thị khối "Món ngon gợi ý cho riêng bạn"
```

### 2. Luồng Đặt món và Thanh toán (Mục 2.4.13 & 2.4.14)
```mermaid
sequenceDiagram
    autonumber
    actor KH as Khách hàng
    participant UI as Giao diện Khách hàng
    participant OC as DieuKhienDonHang
    participant DB as Cơ sở dữ liệu (MySQL)

    KH->>UI: Nhấn "Xác nhận đặt hàng"
    UI->>OC: POST /api/orders (MaDiaChi, PhuongThucThanhToan, GhiChu)
    OC->>DB: Lấy chi tiết giỏ hàng của MaNguoiDung
    DB-->>OC: Danh sách món, Size, Topping
    OC->>DB: INSERT INTO DonDatHang (TrangThai = 'ChoXuLy')
    OC->>DB: INSERT INTO ChiTietDonHang & ChiTietDonHangTuyChon
    OC->>DB: INSERT INTO HoaDonThanhToan
    OC->>DB: DELETE FROM ChiTietGioHang WHERE MaGioHang = ...
    DB-->>OC: Giao dịch Transaction thành công
    OC-->>UI: 201 Created (MaDonHang, TongThanhToan)
    UI-->>KH: Thông báo "Đặt hàng thành công! Đơn hàng đang chờ duyệt"
```

