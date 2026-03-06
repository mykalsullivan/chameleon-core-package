
export default class PhysicsSystem extends System
{
    #entities;
    #physicsOperations;

    constructor(entities, physicsOperations)
    {
        super("Physics SystemUnit");
        this.#entities = entities;
        this.#physicsOperations = physicsOperations;
    }

    tick(deltaTime)
    {

    }
}