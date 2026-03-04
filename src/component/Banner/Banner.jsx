import './Banner.css';
import {useState, useEffect} from 'react';
import banner1 from '../../assets/phomui.jpg';
import banner2 from '../../assets/thooi.jpg';
import banner3 from '../../assets/batoi.jpg';
import banner4 from '../../assets/bv.jpg';
export default function Banner() {
    const banners= [banner1, banner2, banner3, banner4];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % banners.length);
        }, 3000); //Cấu hình cho Banner chuyển động thay đổi sau 3 giây
        return () => clearInterval(interval);
    }, [banners.length]);

    return (
        <div className="banner">
            <img src={banners[index]} className="banner-img" />
            <div className="banner-overlay">
                <h2>Kho tàng phim Việt Nam</h2>
                <p>Phim chiếu rạp và những bộ phim sắp ra mắt đáng chú ý</p>
                <button className="banner-btn">Khám phá ngay</button>
            </div>
        </div>
    );
}