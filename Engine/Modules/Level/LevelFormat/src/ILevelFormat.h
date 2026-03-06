//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../IEngineObject.h"

class ILevelFormat final : public IEngineObject
{
public:
    explicit ILevelFormat(const std::string &id)
        : IEngineObject(id) {}
    ~ILevelFormat() override = default;


};