import Cell from '@components/cell/Cell';
import './Square.css';

import SquareGrid from '@utils/SquareGrid';
import AppContext from '@contexts/AppContext';
import { useContext } from 'react';

function Square()
{
    const size = useContext(AppContext).size;

    return (
        <div className="Square" style={SquareGrid(size)}>
            {[...Array(size*size)].map((_, i)=><Cell key={i}/>)}
        </div>
    )
}

export default Square;