//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../IEngineObject.h"

class World final : public IEngineObject
{
    // Terrain
    // World generator
public:
    explicit World(const std::string &id)
        : IEngineObject(id) {}
    ~World() override = default;
};