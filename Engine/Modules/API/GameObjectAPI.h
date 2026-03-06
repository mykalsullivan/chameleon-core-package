//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class GameObjectAPI final : public IEngineAPI
{
public:
    explicit GameObjectAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~GameObjectAPI() override = default;

    // spawn

    // kill
};