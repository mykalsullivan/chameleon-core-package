import RuntimeBlockLookupTable from "./RuntimeBlockLookupTable.js";

export default class WorldLoader
{
    static createRuntimeBlockLookupTable(blockStringIDArray)
    {
        const blockIDMap = new RuntimeBlockLookupTable();
        for (const block of blockStringIDArray)
            blockIDMap.registerBlock(block);
        return blockIDMap;
    }
}