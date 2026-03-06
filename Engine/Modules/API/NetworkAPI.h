//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class NetworkEngineAPI final : public IEngineAPI
{
public:
    explicit NetworkEngineAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~NetworkEngineAPI() override = default;
};