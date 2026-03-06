//
// Created by msullivan on 3/2/26.
//

#pragma once
#include <string>
#include <memory>
#include "core/IEngineObject.h"

namespace Chameleon
{
    class Script : public IEngineObject
    {
    public:
        explicit Script(std::string id) : IEngineObject(std::move(id)) {}
        ~Script() override = default;
        virtual void action() = 0;
    };
}