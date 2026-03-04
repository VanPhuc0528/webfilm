import Banner from "./../../component/Banner/Banner.jsx";
import FilmHot from "../../component/FlimHot/FlimHot.jsx";
import FlimViet from "../../component/FlimViet/FlimViet.jsx";
import ComingSoon from "../../component/ComingSoon/ComingSoon.jsx";
export default function Home(){
    return (
        <>
            <Banner />
            <FilmHot />
            <FlimViet />
            <ComingSoon />
        </>
    );
}