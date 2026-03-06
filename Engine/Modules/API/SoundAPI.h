//
// Created by msullivan on 2/14/26.
//

#pragma once
#include "IEngineAPI.h"

class CameraAPI final : public IEngineAPI
{
public:
    explicit CameraAPI(const std::string &id)
        : IEngineAPI(id) {}
    ~CameraAPI() override = default;

    void playSound(const std::string &soundAssetID)
    {

    }
};