import "./Header.css";
import { MdSunny } from "react-icons/md";
import { BsFillMoonStarsFill } from "react-icons/bs";
import { FiMenu } from "react-icons/fi";     // ✅ เพิ่มไอคอนเมนู

const Header = ({ title, theme, setTheme, toggleSidebar }) => {

    function toggleTheme() {
        setTheme(theme === "light" ? "dark" : "light");
    }

    return (
        <nav>
            {/* ✅ ปุ่ม Toggle Sidebar */}


            <h1>{title}</h1>

            {/* ✅ ปุ่มสลับ Theme */}
            <span onClick={toggleTheme} className="theme-btn">
                {theme === "light" ? <MdSunny size={30}/> : <BsFillMoonStarsFill size={24}/>}
            </span>
        </nav>
    );
};

export default Header;
