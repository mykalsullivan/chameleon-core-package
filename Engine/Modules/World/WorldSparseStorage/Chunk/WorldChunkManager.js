export default class WorldChunkManager
{
    #chunks = new Map();

    #toKey(x, y)
    {
        return `${x},${y}`;
    }

    getChunk(x, y)
    {
        return this.#chunks.get(this.#toKey(x, y));
    }

    setChunk(x, y, chunk)
    {
        this.#chunks.set(this.#toKey(x, y), chunk);
    }
}