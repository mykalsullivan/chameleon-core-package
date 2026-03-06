
export default class Viewport
{
    #backend;
    #devicePixelRatio;

    constructor(width = 0, height = 0, backend = null)
    {
        this.#backend = backend;
        this.#devicePixelRatio = window.devicePixelRatio || 1;

        this.addComponent("Position", new PositionComponent(0, 0));
        this.addComponent("Dimensions", new DimensionsComponent(width, height));
        this.addComponent("Transform", new TransformComponent(0, 1));
        this.addComponent("Text", new TextComponent("Viewport"));
    }

    draw(renderBatch, imageCache)
    {
        if (renderBatch.length === 0) return;
        this.#backend.draw(renderBatch, imageCache);
    }
}