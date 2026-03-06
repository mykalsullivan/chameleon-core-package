import RenderObject from "./RenderObject.js";

export default class ParallaxRenderer
{
    #viewport;

    constructor(viewport)
    {
        this.#viewport = viewport;
    }

    #generateParallaxLayerRenderObject(parallaxLayer, camera)
    {
        const renderObject = new RenderObject();
        // do stuff
        return renderObject;
    }

    generateRenderBatch(parallaxLayers, camera)
    {
        const renderBatch = [];
        if (parallaxLayers)
            for (const parallaxLayer of parallaxLayers)
                renderBatch.push(this.#generateParallaxLayerRenderObject(parallaxLayer, camera));
        return renderBatch;
    }
}