import System from "../../../ecs/systems/ExampleSystem.js";

export default class AISystem extends System
{
    #entityManager;
    #entityRegistry;

    constructor(entityManager, entityRegistry)
    {
        super("AI SystemUnit");
        this.#entityManager = entityManager;
        this.#entityRegistry = entityRegistry;
    }

    init()
    {

    }

    destroy()
    {

    }

    tick(deltaTime)
    {

    }
}