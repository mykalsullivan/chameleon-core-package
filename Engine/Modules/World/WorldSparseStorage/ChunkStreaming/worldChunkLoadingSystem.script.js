import WorldChunk from "../../games/worldGen/WorldSparseStorage.js";

export default class WorldChunkLoadingSystem
{
    #chunks;
    #visibleChunks;
    #cache;
    #storage;
    #generator;
    #maxLoaded = 256;

    constructor(chunks, visibleChunks, cache, storage, generator)
    {
        this.#chunks = chunks;
        this.#visibleChunks = visibleChunks
        this.#cache = cache;
        this.#storage = storage;
        this.#generator = generator;
    }

    async #getChunk(x, y)
    {
        const key = WorldChunk.key(x, y);
        if (this.#chunks.has(key))
            return this.#chunks.get(key);

        let chunk = await this.#cache.get(key);
        if (!chunk) chunk = await this.#storage.load(x, y);
        if (!chunk) chunk = await this.#generator.generateChunk(x, y);

        this.#chunks.set(key, chunk);
        return chunk;
    }

    #unloadChunk(x, y)
    {
        const key = WorldChunk.key(x, y);
        const chunk = this.#chunks.get(key);
        if (!chunk) return;
        this.#storage.save(chunk);
        this.#chunks.delete(key);
    }

    #pruneAround(playerChunkX, playerChunkY, viewDistance = 8)
    {
        for (const key of this.#chunks.keys())
        {
            const [x, y] = key.split(",").map(Number);
            if (Math.abs(x - playerChunkX) > viewDistance ||
                Math.abs(y - playerChunkY) > viewDistance)
                this.#unloadChunk(x, y);
        }
    }

    onTick(deltaTime)
    {

    }
}