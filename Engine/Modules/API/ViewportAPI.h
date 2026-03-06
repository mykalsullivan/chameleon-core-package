//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class ViewportAPI final : public IEngineAPI
{
public:
    explicit ViewportAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~ViewportAPI() override = default;

    /*
    toScreenCoords(x, y)
    {
        const point = new Map();
        const scale = this.getComponent("Transform").scale;
        point.set(x, (x * scale));
        point.set(y, (y * scale));
        return point;
    }

    toWorldCoords(x, y)
    {
        const point = new Map();
        const scale = this.getComponent("Scale").scale;
        point.set(x, (x / scale));
        point.set(y, (y / scale));
        return point;
    }

    resize(width, height)
    {
        const size = this.getComponent("Dimensions");
        size.width = width;
        size.height = height;

        const physicalWidth = Math.floor(width * this.#devicePixelRatio);
        const physicalHeight = Math.floor(height * this.#devicePixelRatio);
        this.#backend.resize(physicalWidth, physicalHeight);
    }

    setScale(scale)
    {
        this.getComponent("Scale").scale = scale;
    }

    get size() { return this.getComponent("Dimensions"); }
    get scale() { return this.getComponent("Transform").scale; }

    clear()
    {
        this.#backend.clear();
    }
    */
};