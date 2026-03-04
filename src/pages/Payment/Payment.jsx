import "./Payment.css";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Payment() {
  const location = useLocation();
  const plan = location.state;

  const [accepted, setAccepted] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  if (!plan) {
    return <h2>Không có gói nào được chọn!</h2>;
  }

  return (
    <div className="payment-container">
      <div className="infor-payment">
        <h1>Thông tin thanh toán</h1>

        <div className="infor-premium">
          <p>Tên dịch vụ: {plan.nameService}</p>
          <p>Thời hạn sử dụng: {plan.timeuse}</p>
          <p>Giá gói: {plan.total} VNĐ</p>
          <p>Thuế: {plan.tax}</p>
          <p><b>Tổng thanh toán: {plan.total} VNĐ</b></p>
        </div>

        <div className="infor-customer">
          <h2>Thông tin khách hàng</h2>
          <p>Email: {user?.email || "Chưa đăng nhập"}</p>
          <p>Tên đăng nhập: {user?.username || "Chưa đăng nhập"}</p>
        </div>
      </div>

      <div className="qr-payment">
        <h1>Quét mã QR để thanh toán</h1>

        <div className="infor-notice">
          <h2>Để tiếp tục mua hàng</h2>
          <p>Bạn cần quét mã QR để hoàn tất thanh toán</p>
          <button onClick={() => setAccepted(true)}>
            Tôi Đồng Ý
          </button>
        </div>

        <div className="qr-wrapper">
          {!accepted && (
            <div className="qr-lock">
              🔒 Vui lòng bấm "Tôi Đồng Ý"
            </div>
          )}

          {accepted && (
            <div className="qr-code">
              <img src="/qr.png" alt="QR Code" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}