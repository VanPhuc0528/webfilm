import "./Premium.css"
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Premium() {

    const navigate = useNavigate();
    const [plans, setPlans] = useState([]); // ⭐ state lưu plans

    const handleChoose = (plan) => {
        navigate("/payment", { state: plan });
    };

    useEffect(() => {
        fetch("http://localhost:3001/plans")
            .then(res => res.json())
            .then(data => {
                setPlans(data); // ⭐ lưu data vào state
            })
            .catch(err => console.error("Lỗi:", err));
    }, []);

    return (
        <div className="premium-container">

            <div className="premium-header">
                <h1>Gói Premium</h1>
                <h2>
                    Trải nghiệm xem phim không giới hạn với gói Premium của chúng tôi.
                    Xem những chương trình mới hoặc sắp ra mắt không giới hạn!
                </h2>
            </div>

            <div className="header-2">
                <h1>Chọn gói phù hợp với bạn</h1>
            </div>

            {plans.map((plan) => (
                <div className="pricing-card" key={plan.month}>
                    <span className="card-left">{plan.month}</span>
                    <h2>{plan.pricePerMonth.toLocaleString()} VNĐ/tháng</h2>
                    <p>{plan.nameService}</p>
                    <button
                        className="choose-btn"
                        onClick={() => handleChoose(plan)}
                    >
                        Chọn
                    </button>
                </div>
            ))}

        </div>
    );
}