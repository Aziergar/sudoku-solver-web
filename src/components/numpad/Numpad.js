import './Numpad.css';
import AppContext from "@contexts/AppContext";
import { useContext } from "react";

import Num from "@components/num/Num";

function Numpad() {
    let size = useContext(AppContext).size;
    size *= size;

    const numStyle = {
        width: `${100 / (size + 1)}cqw`,
        height: `${100 / (size + 1)}cqw`,
        lineHeight: `${100 / (size + 1)}cqw`,
        fontSize: `${80 / (size + 1)}cqw`,
    }

    return (
        <div className="Numpad">
            {
                [...Array(size + 1)].map((_, i) =><Num key={i} value={i? i : null} style={numStyle}></Num>)
            }
        </div>
    )
}

export default Numpad;