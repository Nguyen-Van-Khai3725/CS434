# SƠ ĐỒ HOẠT ĐỘNG (ACTIVITY DIAGRAMS)
## CÁC QUY TRÌNH NGHIỆP VỤ CHÍNH

### 1. Hoạt động Đặt món & Gợi ý món yêu thích (Mục 2.3.13 & 2.3.17)
```mermaid
flowchart TD
    Start([Bắt đầu]) --> ViewMenu[Khách hàng xem Menu món ăn]
    ViewMenu --> HasHistory{Có lịch sử đặt món?}
    HasHistory -- Có --> RecEngine[Thuật toán gợi ý món dựa trên danh mục đã dùng]
    HasHistory -- Không --> TrendEngine[Đề xuất món bán chạy nhất quán]
    RecEngine --> ShowRec[Hiển thị danh sách Gợi ý món yêu thích]
    TrendEngine --> ShowRec
    ShowRec --> SelectDish[Khách hàng chọn món ăn]
    SelectDish --> ChooseSize[Chọn kích thước: S / M / L]
    ChooseSize --> ChooseTopping[Chọn tùy chọn: Đường / Đá / Topping]
    ChooseTopping --> AddToCart[Thêm vào giỏ hàng]
    AddToCart --> Checkout{Tiến hành thanh toán?}
    Checkout -- Chưa --> ViewMenu
    Checkout -- Có --> SelectAddress[Chọn địa chỉ giao hàng]
    SelectAddress --> SelectPayment[Chọn phương thức thanh toán]
    SelectPayment --> SubmitOrder[Xác nhận đặt đơn]
    SubmitOrder --> SaveOrder[(Lưu vào CSDL DonDatHang)]
    SaveOrder --> NotifyStaff[Thông báo đơn hàng mới tới Nhân viên]
    NotifyStaff --> End([Kết thúc])
```

### 2. Hoạt động Nhân viên Phê duyệt & Giao hàng (Mục 2.3.9 & 2.3.12)
```mermaid
flowchart TD
    StartStaff([Nhân viên đăng nhập]) --> OrderList[Xem danh sách đơn đặt hàng mới]
    OrderList --> CheckOrder[Kiểm tra nguyên liệu và chi tiết đơn]
    CheckOrder --> ApproveDecision{Duyệt đơn?}
    ApproveDecision -- Không / Hết món --> RejectOrder[Hủy đơn & Thông báo khách hàng]
    RejectOrder --> EndStaff([Kết thúc])
    ApproveDecision -- Duyệt --> ChangeStatusPrep[Cập nhật trạng thái: Đang chế biến]
    ChangeStatusPrep --> AssignShipper[Điều phối tài xế giao hàng]
    AssignShipper --> ChangeStatusDelivery[Cập nhật trạng thái: Đang giao hàng]
    ChangeStatusDelivery --> DeliverySuccess{Giao thành công?}
    DeliverySuccess -- Thành công --> CompleteOrder[Cập nhật trạng thái: Hoàn thành & Đã thanh toán]
    DeliverySuccess -- Thất bại --> FailDelivery[Ghi nhận thất bại & Hoàn tiền nếu có]
    CompleteOrder --> EndStaff
    FailDelivery --> EndStaff
```

