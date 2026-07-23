function SquareGrid(size)
{
    return {
        display: 'grid',
        gridTemplateRows: `repeat(${size}, 1fr)`,
        gridTemplateColumns: `repeat(${size}, 1fr)`
    }
}

export default SquareGrid;