---
icon: fontawesome/solid/gauge-simple-high
---

# Limiting


### Limit the number of instructions to be executed

Example of how to run some example and limit the "instructions":

```bash
./wepsim.sh -a stepbystep \
            --checkpoint ./repo/checkpoint/tutorial_1.txt \
            --maxi 10
```
Output:
```bash linenums="1"
pc,             instruction,            changes_from_zero_or_current_value
pc = 0x8000,    la $a0 helloworld,      register R4 = 0x1000; register R29 = 0x100000; register PC = 0x8004
pc = 0x8004,    li $v0 4,               register R2 = 0x4; register R4 = 0x1000; register PC = 0x8008
pc = 0x8008,    syscall,                register R26 = 0x1000; register R29 = 0xffff8; register PC = 0x138; memory 0xffffc = 0x800c
pc = 0x138,     li $27 4,               register R27 = 0x4; register PC = 0x13c
pc = 0x13c,     beq $v0 $27 sys_print,  register PC = 0x130
pc = 0x130,     b sys_print,            register PC = 0x127
pc = 0x124,     la $26 msgi0,           register R26 = 0xc; register PC = 0x128
pc = 0x128,     b sys_print,            register PC = 0x121
ERROR: Execution: more than 10 instructions executed before application ends..
```


### Limit the number of "clock cycles" to be executed

Example of how to run some example and limit the "clock cycles":
```bash linenums="1"
./wepsim.sh -a stepbystep \
            --checkpoint ./repo/checkpoint/tutorial_1.txt \
            --maxc 29
```
Output:
```bash linenums="1"
pc,             instruction,            changes_from_zero_or_current_value
pc = 0x8000,    la $a0 helloworld,      register R4 = 0x1000; register R29 = 0x100000; register PC = 0x8004
pc = 0x8004,    li $v0 4,               register R2 = 0x4; register R4 = 0x1000; register PC = 0x8008
ERROR: Execution: Warning: clock cycles limit reached in a single instruction..
```

