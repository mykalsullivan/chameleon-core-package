//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class RenderAPI final : public IEngineAPI
{
public:
    explicit RenderAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~RenderAPI() override = default;
};