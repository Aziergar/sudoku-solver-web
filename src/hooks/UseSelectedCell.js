import { useState } from "react";

function useSelectedCell() {
    let [state, setState] = useState(null);

    function setSelected(cell, value) {
        if (cell) {
            cell.setSelected(value);
        }
    }

    function setSelectedCell(cell) {
        setSelected(state, false);
        setState(cell);
        setSelected(cell, true);
    }

    return [state, setSelectedCell];
}

export default useSelectedCell;