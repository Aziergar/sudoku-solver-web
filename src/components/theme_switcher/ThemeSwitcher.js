import './ThemeSwitcher.css';
import SunImg from "@assets/sun.svg";
import MoonImg from "@assets/moon.svg";
import AppContext from "@contexts/AppContext";
import { useContext, useEffect } from "react";

import MaskImageStyle from '@utils/MaskImageStyle';

function getSlidingWindow() {
    return document.getElementById("Theme-Sliding-Window");
}

function ThemeSwitcher() {
    const context = useContext(AppContext);

    function onClick() {
        context.dispatchTheme({ type: "switch" });
    }

    function onHover() {
        getSlidingWindow().classList.add("Theme-Sliding-Window-Transition");
    }

    useEffect(() => {
        window.onresize = () => {
            getSlidingWindow().classList.remove("Theme-Sliding-Window-Transition");
        }
    });

    return (
        <div className="Theme-Switcher" onMouseOver={onHover} onClick={onClick}>
            <div className="Light-Theme-Icon Theme-Icon" style={MaskImageStyle(SunImg)}></div>
            <div className="Dark-Theme-Icon Theme-Icon" style={MaskImageStyle(MoonImg)}></div>
            <div id="Theme-Sliding-Window" className="Theme-Sliding-Window"></div>
        </div>
    )
}

export default ThemeSwitcher;