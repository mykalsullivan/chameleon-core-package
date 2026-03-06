import Point from "../../util/Point.js";

export const CHUNK_SIZE = 32;

export default class WorldChunk
{
    #position;
    #blocks = new Uint16Array(CHUNK_SIZE * CHUNK_SIZE);
    #biomes = new Uint16Array(CHUNK_SIZE * CHUNK_SIZE);
    #lighting = new Uint8Array(CHUNK_SIZE * CHUNK_SIZE);
    #dirty = true;

    constructor(x, y)
    {
        this.#position = new Point(x, y);
    }

    static key(x, y)
    {
        return `(${x},${y})`;
    }

    get position() { return this.#position; }

    setDirty() { this.#dirty = true; }
    setClean() { this.#dirty = true; }

    getBlock(x, y)
    {
        return this.#blocks[y * CHUNK_SIZE + x];
    }

    setBlock(x, y, blockID)
    {
        this.#blocks[y * CHUNK_SIZE + x] = blockID;
        this.setDirty();
    }

    getBiome(x, y)
    {
        return this.#biomes[y * CHUNK_SIZE + x];
    }

    setBiome(x, y, biomeID)
    {
        this.#biomes[y * CHUNK_SIZE + x] = biomeID;
        this.setDirty();
    }

    getLighting(x, y)
    {
        return this.#lighting[y * CHUNK_SIZE + x];
    }

    setLighting(x, y, lightingValue)
    {
        this.#biomes[y * CHUNK_SIZE + x] = lightingValue;
        this.setDirty();
    }
}