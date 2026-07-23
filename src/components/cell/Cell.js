import {useContext, useMemo, useReducer, useState } from 'react';
import './Cell.css';

import SquareGrid from '@utils/SquareGrid';
import AppContext from '@contexts/AppContext';

class CellValue {
    #value = null;
    #possibleValues = [];

    get value() {
        return this.#value;
    }

    set value(newValue) {
        this.#possibleValues = [];
        this.#value = newValue;
    }

    get possibleValues() {
        return this.#possibleValues;
    }
}

function cellValueReducer(cellValue, action) {
    switch (action.type) {
        case 'set': {
            let result = new CellValue();
            result.value = action.value;
            return result;
        }
    }
}

function PossibleValuesStyle(size) {
    return {
        fontSize: `${80 / size}cqh`,
        lineHeight: `${100 / size}cqh`
    }
}

function GetNumberAtLocation(cellValue, index) {
    if (cellValue.possibleValues.includes(index + 1)) {
        return index + 1;
    }
}

function GetContent(cellValue, size) {
    const isValueSet = !!cellValue.value;
    if (isValueSet) {
        return <div className="Value">{cellValue.value}</div>;
    }
    if (!!cellValue.possibleValues.length) {
        const style = PossibleValuesStyle(size);

        return [...Array(size * size)].map((_, i) => (
            <div key={i} style={{ ...style, ...{ display: 'none' } }}>{GetNumberAtLocation(cellValue, i)}</div>
        ))
    }
}

function Cell() {
    const [cellValue, dispatchCellValue] = useReducer(cellValueReducer, new CellValue());
    const [selected, setSelected] = useState(false);

    const context = useContext(AppContext);
    let size = context.size;

    const isValueSet = !!cellValue.value;
    isValueSet && (size = 1);

    const content = useMemo(() => GetContent(cellValue, size), [cellValue, size]);

    const onClick = (event) => {
        context.setCell({dispatch: dispatchCellValue, setSelected: setSelected});
        event.stopPropagation();
    };

    const style = SquareGrid(size);
    if(selected) {
        style.backgroundColor = "var(--primary)";
    }

    return (
        <div className="Cell" style={style} onClick={onClick}>
            {content}
        </div>
    );
}

export default Cell;