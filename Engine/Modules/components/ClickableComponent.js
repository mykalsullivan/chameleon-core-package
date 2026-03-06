export default class ClickableComponent
{
    constructor(onClickDown = null, onClickUp = null, onClickHold = null, onClickHoldTime = 300)
    {
        this.onClickDown = onClickDown;
        this.onClickUp = onClickUp;
        this.onClickHold = onClickHold;
        this.onClickHoldTime = onClickHoldTime;
    }
}