//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class EngineLifecycleAPI final : public IEngineAPI
{
public:
    explicit EngineLifecycleAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~EngineLifecycleAPI() override = default;
};