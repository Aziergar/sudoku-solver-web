import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

import AppContext from '@contexts/AppContext';
import Table from '@components/table/Table';
import Numpad from '@components/numpad/Numpad';
import SizeSelector from '@components/size_selector/SizeSelector';
import ThemeSwitcher from './components/theme_switcher/ThemeSwitcher';

import useSelectedCell from '@hooks/UseSelectedCell';
import useTheme from '@hooks/UseTheme';


function App() {
    const [size, setSize] = useState(3);
    const [cell, setCell] = useSelectedCell();
    const [theme, dispatchTheme] = useTheme("default");
    const contextValue = {
        size,
        setSize,

        cell,
        setCell,

        theme,
        dispatchTheme
    };

    const removeCellSelection = () => {
        setCell(null);
    }

    return (
        <AppContext value={contextValue}>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
            <meta name="color-scheme" content="dark light" />
            <div className='App' onClick={removeCellSelection}>
                <div className='Sudoku-Container'>
                    <Table />
                    <Numpad />
                </div>
                <div className="Controllers-Container">
                    <SizeSelector />
                    <ThemeSwitcher />
                </div>
            </div>
        </AppContext>
    );
}

export default App;
