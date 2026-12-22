---
icon: fontawesome/solid/clipboard-check
---

# Loops in RISC-V

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)
+ Tutorial available for [Google colab](https://githubtocolab.com/wepsim/info/blob/master/tutorials/riscv/ws_el_loop_rv_v1.ipynb)                 


Content:

+ FOR-like loop: x1 != 5
+ FOR-like loop: x1 <  5
+ FOR-like loop: x1 <= 5

Loop constructions translated into assembly.


## 1. Loops in Assembly

### 1.1. FOR-like Loop: `x1 != 5`

**Example:**

```asm
.text
main:
       # for (x1 = 0; x1 != 5; x1++)
       li      x1, 0
       li      x2, 5
loop1: beq     x1, x2, end1
       # {
       #   ...
           addi    x1, x1, 1
           beq     x0, x0, loop1
       # }
end1:
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa8CHAAzLgCd0EgIzgAvOAAMAbnBHwAQjMBWa0YDUroerUAbSl5uGADQWKv6+-hIATMGOwN5cXLCGBOBs0ACOXkbBUcHQCgAmhqFemgDeJeqaqrS1lf7gsgUFfmrZAcHFDeppmeoS5jmD4PGJXf6aAL7A+UXK6kA&cache=NoXSA)


### 1.2. FOR-like Loop: `x1 < 5`

**Example:**

```asm
.text
main:
       # for (x1 = 0; x1 < 5; x1++)
       li      x1, 0
       li      x2, 5
loop2: bge     x1, x2, end2
       # {
       #   ...
           addi    x1, x1, 1
           beq     x0, x0, loop2
       # }
end2:
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa8CHAAzLgCd0EgIzgAvOAAMAbnBHwAHnABWa0YDUroerUAbSl5uGADQWKv6+-hIATMGOwN5cXLCRBOBs9NBeRsFRwdAKACaRoV6aAN7F6pqqtDUV-uCy+fl+alkBwYZ1-mzQAI6Z5tmD4PGJRfWaAL7AeYXK6kA&cache=NoXSA)


### 1.3. FOR-like Loop: `x1 <= 5`

**Example:**

```asm
.text
main:
       # for (x1 = 0; x1 <= 5; x1++)
       li      x1, 0
       li      x2, 5
loop3: bgt     x1, x2, end3
       # {
       #   ...
           addi    x1, x1, 1
           beq     x0, x0, loop3
       # }
end3:
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa8CHAAzLgCd0EgIzgAvOAAMAbnBHwAHjMBWa0YDUroerUAbSl5uGADQWKv6+-hIATMGOwN5cXLAAzATgbPRYXkbBUcHQCgAmSaFemgDeJeqaqrS1lf7gsgUFfmrZAcGG9f5s0ACOWeY5Q+DxicUNmgC+wPlFyupAA&cache=NoXSA)


