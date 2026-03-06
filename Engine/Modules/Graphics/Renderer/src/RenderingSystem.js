export default
{
    name: "RenderingSystem",
    description: "Renders stuff to the viewport.",

    tick(deltaTime)
    {
        // --- Get the current scene ---


        // --- Begin the render frame ---
        this.#renderer.beginFrame(deltaTime, this.#scenes.m_Current);

        // --- End the render frame ---
        this.#renderer.endFrame();
    }
}