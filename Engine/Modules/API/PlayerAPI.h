//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class PlayerAPI final : public IEngineAPI
{
public:
    explicit PlayerAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~PlayerAPI() override = default;
};