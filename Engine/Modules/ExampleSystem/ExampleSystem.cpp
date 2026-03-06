//
// Created by msullivan on 3/3/26.
//

#include <Chameleon/System.h>

using namespace Chameleon;

class ExampleSystem : public System
{
public:
    ExampleSystem() : System("Main") {}

    void init(const Config &config) override
    {

    }

    void tick() override
    {

    }

    void destroy() override
    {

    }
};

int main()
{
    ExampleSystem system;
    system.init();

}