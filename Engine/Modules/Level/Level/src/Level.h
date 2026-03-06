//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../IEngineObject.h"

class Level final : public IEngineObject
{
public:
    explicit Level(const std::string &id)
        : IEngineObject(id) {}
    ~Level() override = default;


};
