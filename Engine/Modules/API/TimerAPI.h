//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class TimeAPI final : public IEngineAPI
{
public:
    explicit TimeAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~TimeAPI() override = default;
};