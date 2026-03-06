//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class LevelAPI final : public IEngineAPI
{
public:
    explicit LevelAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~LevelAPI() override = default;
};