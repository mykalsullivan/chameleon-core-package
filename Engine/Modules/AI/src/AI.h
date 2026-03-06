//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "engineObjects/IEngineObject.h"

class AI final : public IEngineObject
{
public:
    explicit AI(const std::string &id) : IEngineObject(id) {}
};
