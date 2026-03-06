export default class ScrollableComponent
{
    constructor(offsetX = 0, offsetY = 0, maxX = 0, maxY = 0)
    {
        this.offsetX = offsetX;
        this.offsetY = offsetY;
        this.maxX = maxX;
        this.maxY = maxY;
    }
}