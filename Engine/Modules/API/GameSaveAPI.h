//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class GameSaveAPI final : public IEngineAPI
{
public:
    explicit GameSaveAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~GameSaveAPI() override = default;
};