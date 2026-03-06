//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../IEngineObject.h"

class IEngineAPI : public IEngineObject
{
public:
    explicit IEngineAPI(const std::string &id)
        : IEngineObject(id) {}
    ~IEngineAPI() override = 0;
};