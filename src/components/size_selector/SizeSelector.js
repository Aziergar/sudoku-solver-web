import './SizeSelector.css';
import AppContext from "@contexts/AppContext";
import { useContext } from "react";

function SizeSelector() {
    const context = useContext(AppContext);
    const size = context.size;

    function onChange(event) {
        context.setSize(parseInt(event.currentTarget.value));
    }

    return (
        <div className="Size-Selector-Container">
            <select className="Size-Selector" value={size} onChange={onChange}>
                <option value="3">3x3</option>
                <option value="4">4x4</option>
            </select>
        </div>
    )
}

export default SizeSelector;