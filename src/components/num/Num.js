import { useContext } from 'react';
import './Num.css';
import AppContext from '@contexts/AppContext';


function Num({ value, style }) {
    const cell = useContext(AppContext).cell;
    const onClick = (event) => {
        if (cell) {
            cell.dispatch({ type: "set", value: value });
        }
    }

    return (
        <div className="Num-Container">
            <div className="Num" style={style} onClick={onClick}>
                {value}
            </div>
        </div>
    )
}

export default Num;