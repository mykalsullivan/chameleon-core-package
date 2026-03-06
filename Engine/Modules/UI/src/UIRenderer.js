import RenderObject from "./RenderObject.js";

export default class UIRenderer
{
    #viewport;
    #imageCache;

    constructor(viewport, imageCache)
    {
        this.#viewport = viewport;
        this.#imageCache = imageCache;
    }

    #generateElementRenderObject(element, camera)
    {
        // There is a LOT of stuff to do here depending on how elements are stored.
    }

    #generateSceneLayerRenderBatch(uiLayer, camera)
    {
        const renderBatch = [];
        for (const renderObject of this.#generateElementRenderObject(uiLayer))
            renderBatch.push(renderObject);
        return renderBatch;
    }

    generateRenderBatch(ui, camera)
    {
        const renderBatch = [];
        for (const uiLayer of ui.layers)
        {
            const uiLayerRenderObjects = this.#generateSceneLayerRenderBatch(uiLayer, camera)
            for (const elementRenderObject of uiLayerRenderObjects)
                renderBatch.push(elementRenderObject);
        }
        return renderBatch;
    }
}