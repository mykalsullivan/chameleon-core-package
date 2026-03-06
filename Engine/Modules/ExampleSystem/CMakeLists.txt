cmake_minimum_required(VERSION 3.30)
project(ExampleSystem LANGUAGES C CXX)

file(GLOB SRC_FILES
    "${CMAKE_CURRENT_SOURCE_DIR}/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.c"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
)

add_executable(ExampleSystem ${SRC_FILES})