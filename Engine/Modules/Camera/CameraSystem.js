export default
{
    name: "CameraSystem",
    description: "Handles camera movement.",

    tick(deltaTime)
    {
        if (!this.#camera) return;

        const pos = this.#camera.getComponent("PositionComponent");
        if (!pos) return;

        // Smooth follow
        this.#camera.position.x += (pos.x - this.#camera.position.x) * this.#camera.lerp;
        this.#camera.position.y += (pos.y - this.#camera.position.y) * this.#camera.lerp;

        // Velocity
        this.#camera.position.x += this.#camera.velocity.x * deltaTime;
        this.#camera.position.y += this.#camera.velocity.y * deltaTime;
    }
}