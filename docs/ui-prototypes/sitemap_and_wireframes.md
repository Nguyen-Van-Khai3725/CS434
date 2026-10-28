# CẤU TRÚC GIAO DIỆN VÀ SƠ ĐỒ ĐIỀU HƯỚNG (SITEMAP & WIREFRAMES)
## DỰ ÁN WEBSITE KINH DOANH ĐỒ ĂN THỨC UỐNG

### 1. Sơ đồ cây điều hướng (SiteMap)
```mermaid
graph TD
    Root[Trang Chủ F&B Store] --> Menu[Thực đơn toàn diện]
    Root --> RecSection[Khu vực Gợi ý món yêu thích]
    Root --> CartPage[Giỏ hàng & Checkout]
    Root --> AuthPages[Đăng nhập / Đăng ký / Quên OTP]

    AuthPages --> UserPortal[Cổng thông tin Khách hàng]
    UserPortal --> OrderHistory[Lịch sử đơn hàng & Đánh giá]
    UserPortal --> AddressBook[Sổ địa chỉ nhận hàng]

    AuthPages --> StaffPortal[Cổng Nhân viên]
    StaffPortal --> StaffOrders[Duyệt đơn & Giao hàng]
    StaffPortal --> StaffAttendance[Xem lịch chấm công]

    AuthPages --> AdminPortal[Trang Quản trị Admin]
    AdminPortal --> AdminDashboard[Thống kê doanh thu & Đơn hàng]
    AdminPortal --> AdminCategories[Quản lý danh mục]
    AdminPortal --> AdminProducts[Quản lý món ăn, Size, Topping]
    AdminPortal --> AdminStaff[Quản lý nhân sự, Chấm công, Bảng lương]
```

### 2. Thiết kế luồng trải nghiệm khách hàng (Customer Journey)
1. **Khám phá:** Trang chủ có Banner hấp dẫn, danh mục lọc nhanh (Trà sữa, Cà phê, Ăn vặt, Bánh ngọt), cùng khu vực "Gợi ý cho bạn" với lý do cụ thể.
2. **Tùy biến:** Bấm vào món hiển thị Modal chi tiết cho phép chọn Size (M, L), chọn đường, chọn đá và thêm các Topping theo ý thích kèm tính giá tức thì.
3. **Giỏ hàng:** Xem tổng tiền, tăng/giảm số lượng, xem danh sách topping đi kèm.
4. **Thanh toán:** Chọn địa chỉ giao hàng sẵn có hoặc thêm mới, chọn phương thức (Tiền mặt / Chuyển khoản), bấm Đặt hàng.
5. **Theo dõi đơn:** Xem tiến độ đơn hàng thời gian thực: Chờ xử lý -> Đang chuẩn bị -> Đang giao -> Hoàn thành.

