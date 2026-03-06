import System from "../../../ecs/systems/ExampleSystem.js";

export default class StateSystem extends System
{
    #entities;
    #entityRegistry;

    constructor(entities, entityRegistry)
    {
        super("Mob State SystemUnit");
        this.#entities = entities;
        this.#entityRegistry = entityRegistry;
    }

    tick(deltaTime)
    {

    }
}