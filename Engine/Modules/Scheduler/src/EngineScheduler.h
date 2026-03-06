//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../../EngineObjectContainer.h"
#include "../IEngineObject.h"
#include "../systems/EngineSystem.h"

class EngineScheduler final : public IEngineObject
{
    // Master tickrate
    const EngineObjectContainer<EngineSystem> m_Systems;

public:
    explicit EngineScheduler(const std::string &id)
        : IEngineObject(id) {}
    ~EngineScheduler() override = default;

    void registerSystem(const std::string &systemID)
    {

    }

    void tick(const int deltaTime) const
    {
        for (const sys of this.#m_Systems)
        {
            sys.accumulator += deltaTime;
            const interval = 1 / sys.tickRate;
            if (sys.accumulator >= interval)
            {
                sys.tick(interval);
                sys.accumulator -= interval;
            }
        }
    }

    // Pause
    // Unpause
    // sendMessage
    // onMessage
};
