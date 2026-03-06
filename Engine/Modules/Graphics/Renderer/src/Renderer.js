import WorldRenderer from "./TerrainRenderer/WorldRenderer.js";
import UIRenderer from "./TerrainRenderer/UIRenderer.js";

export default class Renderer
{
    #viewport;
    #imageCache;

    #parallaxRenderer;
    #worldRenderer;
    #sceneRenderer;

    #isPaused = false;
    #frameCounter = 0;
    #drawQueue = [];

    constructor(viewport, imageCache)
    {
        this.#viewport = viewport;
        this.#imageCache = imageCache;

        this.#parallaxRenderer = new ParallaxRenderer(viewport)
        this.#worldRenderer = new WorldRenderer(viewport, imageCache);
        this.#sceneRenderer = new UIRenderer(viewport, imageCache);
        console.log("Renderer initialized");
    }

    #generateClearColorRenderObject(backgroundColor)
    {
        const renderObject = new RenderObject();
        renderObject.color = backgroundColor;
        renderObject.x = this.#viewport.size.width / 2;
        renderObject.y = this.#viewport.size.height / 2;
        renderObject.width = this.#viewport.size.width;
        renderObject.height = this.#viewport.size.height;
        renderObject.rotation = 0;
        renderObject.alpha = 1.0;
        return renderObject;
    }

    beginFrame(deltaTime, scene)
    {
        if (!scene)
        {
            console.log("No scene found... cannot draw frame");
            return;
        }
        if (this.#isPaused) return;

        // Reset the draw queue
        this.#drawQueue.length = 0;

        // Get camera
        const camera = scene.camera;

        /* Draw the scene clear color */
        this.#drawQueue.push(this.#generateClearColorRenderObject(scene.clearColor));

        console.log(this.#drawQueue[0].color);

        /* Draw parallax hosts behind the 2D_Exploration worldGen */

        /* Draw the 2D_Exploration worldGen */
        const world = scene.world;
        // for (const renderObject of this.#worldRenderer.generateRenderBatch(camera, worldGen))
        //     this.#renderBatch.push(renderObject);

        /* Draw parallax hosts in front of the 2D_Exploration worldGen */

        /* Draw the UI */
        const ui = scene.ui;
        // for (const renderObject of this.#sceneRenderer.generateRenderBatch(camera, UI))
        //     this.#renderBatch.push(renderObject);

        // This can probably use 'deltaTime' to get the frametime and whatnot for
        // performance tracking. For now, beginFrame() does not use it.
        this.#frameCounter++;
    }

    endFrame()
    {
        this.#viewport.draw(this.#drawQueue, this.#imageCache);
    }

    pause()
    {
        this.#isPaused = true;
    }

    resume()
    {
        this.#isPaused = false;
    }
}