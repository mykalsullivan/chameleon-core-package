//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class ProcessLifecycleAPI final : public IEngineAPI
{
public:
    explicit ProcessLifecycleAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~ProcessLifecycleAPI() override = default;
};