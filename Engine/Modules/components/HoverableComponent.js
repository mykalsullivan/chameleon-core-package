export default class HoverableComponent
{
    constructor(onHover = null, onHoverEnter = null, onHoverExit = null)
    {
        this.onHover = onHover;
        this.onHoverEnter = onHoverEnter;
        this.onHoverExit = onHoverExit;
    }
}