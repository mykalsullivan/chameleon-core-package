//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../IEngineObject.h"

class Scene final : public IEngineObject
{
    // Properties
    // ECS registry
    // Scheduler

public:
    explicit Scene(const std::string &id) : IEngineObject(id) {}
    ~Scene() override = default;

    void tick(const int deltaTime) const
    {
        // Tick the scheduler
    }
};