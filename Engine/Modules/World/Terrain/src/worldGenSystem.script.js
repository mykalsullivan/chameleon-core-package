export class WorldGenSystem
{
    #chunks;
    #visibleChunks;
    #worldInfo;
    #worldState;

    constructor(chunkManager, visibleChunks, worldInfo, worldState)
    {
        this.#chunks = chunkManager;
        this.#visibleChunks = visibleChunks;
        this.#worldInfo = worldInfo;
        this.#worldState = worldState;
        console.log(`[WorldGenSystem] Initialized with seed ${worldInfo.seed}`);
    }

    getChunkKey(x, y)
    {
        return `${x},${y}`;
    }

    hasChunk(x, y)
    {
        return this.#chunks.has(this.getChunkKey(x, y));
    }

    getChunk(x, y)
    {
        return this.#chunks.get(this.getChunkKey(x, y));
    }

    generateChunk(x, y)
    {
        const key = this.getChunkKey(x, y);
        if (this.#chunks.has(key)) return this.#chunks.get(key);

        const chunk = new WorldChunkComponents(x, y);
        this.#populateChunk(chunk);
        this.#chunks.set(key, chunk);
        return chunk;
    }

    #populateChunk(chunk)
    {
        for (let y = 0; y < WorldChunkComponents.CHUNK_SIZE; y++)
        {
            for (let x = 0; x < WorldChunkComponents.CHUNK_SIZE; x++)
            {
                const worldY = chunk.position.y * WorldChunkComponents.CHUNK_SIZE + y;
                chunk.setTile(x, y, worldY > 10 ? 1 : 0); // flat terrain
            }
        }
    }
}


export default class OldWorldGenSystem extends System
{
    constructor(world, generator, session)
    {
        super("World Generation SystemUnit");
        this.world = world;
        this.generator = generator;
        this.session = session;
    }

    update()
    {
        const neededChunks = this.#getNeededChunks();

        for (const chunkPos of neededChunks) {
            if (!this.session.hasChunk(chunkPos)) {
                const chunk = this.generator.generateChunk(chunkPos.x, chunkPos.y);
                this.session.addChunk(chunk);
            }
        }
    }

    #getNeededChunks()
    {
        const player = this.session.player;
        const px = Math.floor(player.position.x / CHUNK_SIZE);
        const py = Math.floor(player.position.y / CHUNK_SIZE);
        const radius = 3;
        const coords = [];

        for (let x = px - radius; x <= px + radius; x++)
            for (let y = py - radius; y <= py + radius; y++)
                coords.push({ x, y });

        return coords;
    }
}