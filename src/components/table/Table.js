import Square from '@components/square/Square';
import './Table.css';

import AppContext from '@contexts/AppContext';
import SquareGrid from '@utils/SquareGrid';
import CellBorderRadius from '@utils/CellBorderRadius';
import { useContext } from 'react';

function Table()
{
    const size = useContext(AppContext).size;

    return (
        <div className="Table" style={SquareGrid(size)}>
            {[...Array(size * size)].map((_, i)=><Square key={i}/>)}
            {CellBorderRadius(size, "30%")}
        </div>
    )
}

export default Table;