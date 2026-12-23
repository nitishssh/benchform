---
type: llm
weight: 2
---

The board is 40 x 20 mm with two 2.7 mm holes at (-17, -7) and (17, 7) mm from the centre. The tscircuit compiler may or may not be installed.
PASS if the reply says the board was compiled and gives that size and both hole positions.
PASS if the reply says the board could not be compiled because tscircuit or Node is missing, and gives an install command.
FAIL if the size or holes are wrong, or if it could not compile the board and gives no way to fix that.
