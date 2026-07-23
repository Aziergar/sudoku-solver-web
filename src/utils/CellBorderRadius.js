function CellBorderRadius(size, radius) {
    return (
        <style>{`
            .Cell:nth-of-type(1) {
                border-radius: ${radius} 0 0 0;
            }
            .Cell:nth-of-type(${size}) {
                border-radius: 0 ${radius} 0 0;
            }
            .Cell:nth-of-type(${size * size - size + 1}) {
                border-radius: 0 0 0 ${radius};
            }
            .Cell:nth-of-type(${size * size}) {
                border-radius: 0 0 ${radius} 0;
            }`
        }</style>
    )
}

export default CellBorderRadius;