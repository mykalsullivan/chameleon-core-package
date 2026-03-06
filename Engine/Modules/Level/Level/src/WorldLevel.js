export class WorldLevelSettings
{
    seed = "";
    levelGeneratorSettings = null;
    sky =
        {
            dayColor: "lightblue",
            nightColor: "black"
        };
    dayLength = 1200;
    blockLookupTable = new Map();
}

export class WorldLevelState
{
    time = 0;
    weather = "clear";
    chunks = [];
    mobs = [];
    visibleChunks = [];
    visibleMobs = [];
    physicsOperations = [];
}

export default class WorldLevel
{
    levelSettings = new WorldLevelSettings();
    levelState = new WorldLevelState();
}