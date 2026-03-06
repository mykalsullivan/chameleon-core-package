export default class FocusableComponent
{
    constructor(active = false, actionList = [])
    {
        this.active = active;
        this.actionList = actionList;
    }
}