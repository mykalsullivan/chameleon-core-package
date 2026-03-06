//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../components/IComponent.h"

struct ViewportComponent final : IComponent
{
    int devicePixelRatio = 1;
    explicit ViewportComponent(const std::string &id)
        : IComponent(id) {}
};