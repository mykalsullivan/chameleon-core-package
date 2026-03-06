export default class TerrainGenerator
{
    constructor()
    {

    }

    // Minimal deterministic pseudo-random generator based on seed
    #createRNG(seed)
    {
        let h = 0;
        for (let i = 0; i < seed.length; i++)
            h = Math.imul(31, h) + seed.charCodeAt(i) | 0;

        return () =>
        {
            h = Math.imul(48271, h) % 0x7fffffff;
            return (h & 0x7fffffff) / 0x7fffffff;
        };
    }

    #perlinNoise(x, y)
    {
        return Array.from({ length: WorldChunkComponents.CHUNK_SIZE }, () =>
            Array.from({ length: WorldChunkComponents.CHUNK_SIZE }, () => Math.random())
        );
    }Ok

    // 1. Generate a height map
    #generateHeightMap()
    {

    }

    // 2. Fill vertical hosts
    #fillVerticalLayers()
    {

    }

    // 3. Carve caves
    #carveCaves()
    {

    }

    // 4. Generate ores
    #generateOres()
    {

    }

    // 5. Generate water
    #fillOceanAndLakes()
    {

    }

    // 6. Generate random water pools
    #generateWaterPools()
    {

    }

    // 7. Generate random lava pools
    #generateLavaPools()
    {

    }

    // 8. Generate trees
    #placeTrees()
    {

    }

    // 9. Generate vegetation
    #generateVegetation()
    {

    }

    // 10. For funsies, place random chests for loot table testing
    #placeRandomChests()
    {

    }

    generateChunk(x, y)
    {
        const blocks = [];
        const noise = this.#perlinNoise(x, y);
        for (let y = 0; y < WorldChunkComponents.CHUNK_SIZE; y++)
        {
            blocks[y] = [];
            for (let x = 0; x < WorldChunkComponents.CHUNK_SIZE; x++)
            {
                const height = Math.floor(noise[y][x] * 10);
                const blockID = height < 3 ? "water" : "grass";
                blocks[y][x] = this.#blockRegistry.getByID(blockID);
            }
        }
        return new WorldChunkComponents(blocks);
    }

    generateNewWorld(seed = crypto.randomUUID().toString())
    {
        const world = new World(seed);
        const chunk = this.generateChunk(0, 0);
        //worldGen.setChunk(0, 0, chunk);
        return world;
    }
}