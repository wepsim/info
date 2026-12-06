---
icon: fontawesome/solid/hand
---

# Additional help


### Help about the cop signal

```bash
./wepsim.sh -a help \
            -m ep \
            -s cop
```
Output:
```bash
Signal COP has 32 possible value:
 * 0 (default value) for Update flags N-Z-V-C.
 * 1 for ALU output = 0x0 (AND). Update flags N-Z-V-C.
 * 2 for ALU output = 0x0 (OR). Update flags N-Z-V-C.
 * 3 for ALU output = 0xffffffff (NOT). Update flags N-Z-V-C.
 * 4 for ALU output = 0x0 (XOR). Update flags N-Z-V-C.
 * 5 for ALU output = 0x0 (SRL). Update flags N-Z-V-C.
 * 6 for ALU output = 0x0 (SRA). Update flags N-Z-V-C.
 * 7 for ALU output = 0x0 (SL). Update flags N-Z-V-C.
 * 8 for ALU output = 0x0 (RR). Update flags N-Z-V-C.
 * 9 for ALU output = 0x0 (LR). Update flags N-Z-V-C.
...
```


### Help about instructions

```bash
./wepsim.sh -a help \
            -m ep \
            -f ./repo/microcode/mips/ep_sig1_base.mc
```
Output:
```bash
Instruction               | Help
and reg reg reg           | 'r1 = r2 & r3'
andi reg reg imm          | 'r1 = r2 & val'
or reg reg reg            | 'r1 = r2 | r3'
ori reg reg imm           | 'r1 = r2 | val'
not reg                   | 'r1 = ~r1'
xor reg reg reg           | 'r1 = r2 ^ r3'
xori reg reg imm          | 'r1 = r2 ^ val'
add reg reg reg           | 'r1 = r2 + r3'
addi reg reg imm          | 'r1 = r2 + val'
sub reg reg reg           | 'r1 = r2 - r3'
sub reg reg imm           | 'r1 = r2 - val'
mul reg reg reg           | 'r1 = r2 * r3'
mul reg reg imm           | 'r1 = r2 * val'
div reg reg reg           | 'r1 = r2 / r3'
rem reg reg reg           | 'r1 = r2 % r3'
srl reg reg imm           | '$r1 = $r2 >>> val'
sll reg reg imm           | '$r1 = $r2 = $r2) pc += 4*offset'
blt reg reg address       | 'if ($r1  $r2) pc += 4*offset'
ble reg reg address       | 'if ($r1 <= $r2) pc += 4*offset'
j address                 | 'pc = addr'
jal address               | '$ra = pc; pc = addr'
jr reg                    | 'pc = r1'
nop                       |
```


### Help about hardware components

```bash
./wepsim.sh -a help \
            -m ep
```
Output:
```bash
Component ;Element        ;States (In)         ;States (Out)        ;Signals
CPU       ;T1             ;REG_MBR             ;BUS_IB              ;T1
CPU       ;T2             ;REG_PC              ;BUS_IB              ;T2
CPU       ;T3             ;SELEC_T3            ;BUS_IB              ;T3
CPU       ;T4             ;REG_RT1             ;BUS_IB              ;T4
CPU       ;T5             ;REG_RT2             ;BUS_IB              ;T5
CPU       ;T6             ;ALU_C6              ;BUS_IB              ;T6
CPU       ;T7             ;REG_RT3             ;BUS_IB              ;T7
...
```


### Help about hardware components (filter by name)

```bash
./wepsim.sh -a help \
            -m ep \
            -p t1
```
Output:
```bash
Descriptions of found elements:
 * Tristate 1.
It has 1 inputs: (1) Input is the value of MBR register.
It has 1 outputs: (1) Output goes to the Internal Bus.
It has 1 signals: (1) T1: Confirm that input value is copied to the output.
It has 0 I/O mapping : .


 * Tristate 10.
It has 1 inputs: (1) Input is the value of the Register File port B output.
It has 1 outputs: (1) Output goes to the Internal Bus.
It has 1 signals: (1) T10: Confirm that input value is copied to the output.
It has 0 I/O mapping : .


 * Tristate 11.
It has 1 inputs: (1) Input is the microinstruction/ExCode output.
It has 1 outputs: (1) Output goes to the Internal Bus.
It has 1 signals: (1) T11: Confirm that input value is copied to the output.
It has 0 I/O mapping : .


 * Tristate 12.
It has 1 inputs: (1) Input is the HPC (hardware performance counter) output.
It has 1 outputs: (1) Output goes to the Internal Bus.
It has 1 signals: (1) T12: Confirm that input value is copied to the output.
It has 0 I/O mapping : .


 * Temporal Register 1.
It has 1 inputs: (1) Input is the Internal Bus.
It has 1 outputs: (1) Output goes to the T4 tristate.
It has 1 signals: (1) C4: Confirm that input is stored.
It has 0 I/O mapping : .
```

