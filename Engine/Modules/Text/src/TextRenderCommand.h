//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "../Texture/RenderCommand.h"

struct TextRenderCommand
{
    std::string value {};
    int color {0x00000000};
    RenderCommand imageCommand {};
};