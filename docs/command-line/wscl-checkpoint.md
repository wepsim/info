---
icon: fontawesome/solid/magnifying-glass
---

# Checkpoint files


## Assembling a checkpoint file

From assembly and microcode, and print it to standard output:
```bash
./wepsim.sh -a build-checkpoint \
            -m ep \
            -f ./repo/microcode/mips/ep_sig1_base.mc \
            -s ./repo/assembly/mips/s1e1.asm
```
Output:
```bash
{
  "metadata": {
    "kernelspec": {
      "name": "node_nteract",
      "language": "javascript",
      "display_name": "Node.js (nteract)"
...
```


## Disassembling a checkpoint file

### Show assembly within checkpoint

Example of getting the assembly code from a checkpoint:
```bash
./wepsim.sh -a show-assembly  \
            --checkpoint ./repo/checkpoint/tutorial_1.txt
```
Output:
```bash

#
# WepSIM (https://wepsim.github.io/wepsim/)
#

.kdata
   vector:  .word rt_i0
            .word rt_div0
            .word rt_sys
...
```


### Show microcode within checkpoint

Example of getting the microcode from a checkpoint:
```bash
./wepsim.sh -a show-microcode \
            --checkpoint ./repo/checkpoint/tutorial_1.txt
```
Output:
```bash
begin
{
                    # if (INT) go mrti
                    (A0=0, B=0, C=1, MADDR=mrti),

    fetch:          (T2, C0),
                    (TA, R, BW=11, M1=1, C1=1),
                    (M2, C2, T1, C3),
                    (A0, B=0, C=0),
...
```


### Show mode used in the checkpoint

Example of getting the mode (processor) from a checkpoint:
```bash
./wepsim.sh -a show-mode      \
            --checkpoint ./repo/checkpoint/tutorial_1.txt
```
Output:
```bash
ep
```


### Show recorded session

Example of getting the recorded session from a checkpoint:
```bash
./wepsim.sh -a show-record    \
            --checkpoint ./repo/checkpoint/tutorial_1.txt
```
Output:
```bash
[0] Open examples
[1] Close examples
[2] Load firmware from example ep:mips/ep_sig1_l10.mc:mips/s4e1.asm
[3] Load assembly from example ep:ep_sig1_l10:s4e1
[4] Change to workspace simulator
[5] Execute microinstruction
[6] Execute microinstruction
[7] Execute microinstruction
[8] Show assembly debugger
[9] Change select details to 12
[10] Set details to SCREEN
[11] Open configuration
[12] Close configuration
[13] Close configuration
[14] Run
[15] Close execution summary
```


