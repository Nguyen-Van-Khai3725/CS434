# SƠ ĐỒ USE CASE (USE CASE DIAGRAMS)
## HỆ THỐNG KINH DOANH ĐỒ ĂN THỨC UỐNG TÍCH HỢP GỢI Ý MÓN

### 1. Biểu đồ Use Case Tổng Quát (Mục 2.2.1)
```mermaid
graph TD
    User["Khách Hàng"]
    Staff["Nhân Viên"]
    Admin["Quản Trị Viên (Admin)"]
    Guest["Khách Vãng Lai"]

    subgraph "Hệ thống F&B"
        UC_Reg["Đăng ký tài khoản"]
        UC_Login["Đăng nhập & Quên mật khẩu"]
        UC_Browse["Xem thực đơn & Chi tiết món"]
        UC_Recommend["Gợi ý món ăn yêu thích"]
        UC_Cart["Quản lý giỏ hàng (Size & Topping)"]
        UC_Address["Quản lý sổ địa chỉ giao hàng"]
        UC_Order["Đặt món & Hủy đơn"]
        UC_Payment["Thanh toán đơn hàng"]
        UC_Review["Đánh giá món ăn"]

        UC_Approve["Duyệt đơn hàng & Theo dõi giao hàng"]
        UC_Timesheet["Xem lịch chấm công cá nhân"]

        UC_ManageCategory["Quản lý danh mục món"]
        UC_ManageProduct["Quản lý sản phẩm & Size & Topping"]
        UC_ManageStaff["Quản lý nhân viên & Phân quyền"]
        UC_ManageAttendance["Chấm công nhân viên"]
        UC_ManagePayroll["Quản lý bảng lương"]
        UC_Dashboard["Thống kê báo cáo doanh thu"]
    end

    Guest --> UC_Reg
    Guest --> UC_Browse

    User --> UC_Login
    User --> UC_Browse
    User --> UC_Recommend
    User --> UC_Cart
    User --> UC_Address
    User --> UC_Order
    User --> UC_Payment
    User --> UC_Review

    Staff --> UC_Login
    Staff --> UC_Approve
    Staff --> UC_Timesheet

    Admin --> UC_Login
    Admin --> UC_ManageCategory
    Admin --> UC_ManageProduct
    Admin --> UC_ManageStaff
    Admin --> UC_ManageAttendance
    Admin --> UC_ManagePayroll
    Admin --> UC_Dashboard
```

