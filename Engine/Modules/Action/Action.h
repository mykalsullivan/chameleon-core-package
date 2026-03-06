//
// Created by msullivan on 2/14/26.
//

#pragma once
#include <functional>
#include "core/IEngineObject.h"

namespace Chameleon
{
    class Action final : public IEngineObject
    {
        const std::function<void()> m_Function {};
    public:
        Action(const std::string &id, const std::function<void()> &function) :
            IEngineObject(id), m_Function(function) {}
        ~Action() override = default;

        void call() const { m_Function(); }
    };
}