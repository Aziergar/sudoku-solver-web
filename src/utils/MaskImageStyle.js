function MaskImageStyle(path)
{
    return {
        maskImage: `url(${path})`,
        maskSize: '100%',
        maskRepeat: 'no-repeat'
    }
}

export default MaskImageStyle;