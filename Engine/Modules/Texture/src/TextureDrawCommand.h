//
// Created by msullivan on 2/14/26.
//

#pragma once
#include <string>

struct RenderCommand
{
    std::string assetID {};
    int x {0}, y {0}, width {0}, height {0};
    float alpha {1.0f}, rotation {0.0f};
};