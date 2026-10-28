/**
 * Application Constants
 */
const ROLES = {
  ADMIN: 'QuanTriVien',
  STAFF: 'NhanVien',
  CUSTOMER: 'KhachHang'
};

const ROLE_IDS = {
  ADMIN: 1,
  STAFF: 2,
  CUSTOMER: 3
};

const ORDER_STATUS = {
  PENDING: 'ChoXuLy',
  CONFIRMED: 'DaXacNhan',
  PREPARING: 'DangCheBien',
  DELIVERING: 'DangGiao',
  COMPLETED: 'HoanThanh',
  CANCELLED: 'DaHuy'
};

const PAYMENT_METHODS = {
  CASH: 'TienMat',
  BANK_TRANSFER: 'ChuyenKhoan',
  CARD: 'The'
};

const PAYMENT_STATUS = {
  UNPAID: 'ChuaThanhToan',
  PAID: 'DaThanhToan',
  REFUNDED: 'HoanTien'
};

const DELIVERY_STATUS = {
  PREPARING: 'DangChuanBi',
  DELIVERING: 'DangGiao',
  SUCCESS: 'GiaoThanhCong',
  FAILED: 'ThatBai'
};

module.exports = {
  ROLES,
  ROLE_IDS,
  ORDER_STATUS,
  PAYMENT_METHODS,
  PAYMENT_STATUS,
  DELIVERY_STATUS
};

