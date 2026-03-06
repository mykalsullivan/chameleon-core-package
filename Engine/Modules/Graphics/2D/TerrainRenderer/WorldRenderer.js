import RenderObject from "./RenderObject.js";

export class ChunkRenderer
{
    #viewport;

    constructor(viewport)
    {
        this.#viewport = viewport;
    }

    #generateBlockRenderObject(blockNumericalID, camera)
    {
        const renderObject = new RenderObject();

        // Get blocks js


        // Construct the render object using information from the blocks
        let blockImagePath;
        let blockX;
        let blockY;
        let blockWidth;
        let blockHeight;
        let blockAlpha;

        return renderObject;
    }

    #generateBlockRenderBatch(blocks, camera)
    {
        const renderBatch = [];
        for (const block of blocks)
            renderBatch.push(this.#generateBlockRenderObject(block, camera));
        return renderBatch;
    }

    #generateChunkRenderBatch(chunk, camera)
    {
        const renderBatch = [];
        for (const renderObject of this.#generateBlockRenderBatch(chunk, camera))
            renderBatch.push(renderObject);
        return renderBatch;
    }

    generateRenderBatch(chunks, camera)
    {
        const renderBatch = [];
        for (const chunk of chunks)
            for (const renderObject of this.#generateChunkRenderBatch(chunk, camera))
                renderBatch.push(renderObject);
        return renderBatch;
    }
}

export class MobRenderer
{
    #viewport;

    constructor(viewport)
    {
        this.#viewport = viewport;
    }

    #generateMobRenderObject(mob, camera)
    {
        // Get definitions js
        const mobMaterialComponent = mob.getComponent("Material");

        // Note: May remove this check in the future. This is here just for safety.
        if (mobMaterialComponent.visible === false)
            return null;

        //

        // Construct the render object using information from the definitions
        let mobImagePath;
        let mobColor;
        let mobX;
        let mobY;
        let mobWidth;
        let mobHeight;
        let mobRotation;
        let mobAlpha;

        const renderObject = new RenderObject();
        renderObject.value = mobImagePath;
        renderObject.color = mobColor;
        renderObject.x = mobX;
        renderObject.y = mobY;
        renderObject.width = mobWidth;
        renderObject.height = mobHeight;
        renderObject.rotation = mobRotation;
        renderObject.alpha = mobAlpha;
        return renderObject;
    }

    generateRenderBatch(mobs, camera)
    {
        const renderBatch = [];
        for (const mob of mobs)
            renderBatch.push(this.#generateMobRenderObject(mob, camera));
        return renderBatch;
    }
}

export default class WorldRenderer
{
    #viewport;
    #chunkRenderer;
    #mobRenderer;

    constructor(viewport)
    {
        this.#viewport = viewport;
        this.#chunkRenderer = new ChunkRenderer(viewport);
        this.#mobRenderer = new MobRenderer(viewport);
    }c

    generateRenderBatch(world, camera)
    {
        const renderBatch = [];
        const chunks = world.chunks;
        const mobs = world.mobs;
        const chunkRenderBatch = this.#chunkRenderer.generateRenderBatch(camera, chunks);
        const mobRenderBatch = this.#mobRenderer.generateRenderBatch(camera, mobs);

        // Add chunk render definitions to the batch
        for (const renderObject of chunkRenderBatch)
            renderBatch.push(renderObject);

        // Add definitions render definitions to the batch
        for (const renderObject of mobRenderBatch)
            renderBatch.push(renderObject);

        return renderBatch;
    }
}