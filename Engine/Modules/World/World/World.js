
export class WorldSettings
{
    // Add stuff here later
}

export class WorldState
{
    worldObjects = new GameObjectManager();
    world
}

export default class World
{
    worldSettings = new WorldSettings();
    worldState = new WorldState();
    worldLevels = [];
}