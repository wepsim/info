---
icon: fontawesome/solid/clipboard-check
---


# If-Then and If-Then-Else in RISC-V

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)
+ Tutorial available for [Google colab](https://githubtocolab.com/wepsim/info/blob/master/tutorials/riscv/ws_el_ifthenelse_rv_v1.ipynb)  

Contents:

* if-then (full assembly version)
* if-then (compact assembly version)
* if-then-else (compact assembly version)

If-Then/If-Then-Else constructions translated into assembly.


## 1. Conditional Instructions: IF-THEN(-ELSE)

### 1.1. If-Then (Full Assembly Version)

**Example:**

```asm
.text
main:
        # int a = 1;
        # int b = 2;
        #
        li      t1, 1
        li      t2, 2

        # // if-then
if_1:   # if (a < b)
        #
        blt     t1, t2, then_1
        beq     x0, x0, end_1

then_1: # {
        #     a = b;
        mv      t1, t2
        # }

end_1:  # <after if code...>
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHCKs4WeAC84AIwBuFerWbt4NgfAAmMxcvnnAG0rOsRgDTHXFh5e9n72Is4a4CRaAGYAtMzQCsCUMQD6RgSWseh6ADw2QhHgYMVsbjrq3n5YIeCJChkB6mzQAI4WEgAMft1+SQAmTcANGVmaAN7N2ep6hmxOEdQAbl6+9WHFmgC+IoNjkXmyMeIATjkAxlwD0LR3AHwBQA&cache=NoXSA)


### 1.2. If-Then (Compact Assembly Version)

**Example:**

```asm
.text
main:
        # int a = 1;
        # int b = 2;
        #
        li      t1, 1
        li      t2, 2

        # // if-then
if_2:   # if (a < b)
        bge     t1, t2, end_2

then_2: # {
        #     a = b;
        mv      t1, t2
        # }

end_2:  # <after if code...>
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHCKs4WeAC84AIwBuFerWbt4NgfAAmMxcvnnAG0rOsRgDTHXFh5e9n72Is4a4CRaAGYAtMzQCsCUMQD69gSWseh6ADw2QhE29NAW3n5YIeBJACYZIokKGVmaAN4B6prqeoZsThHUAG5evuBVndkAviJ1LZF5sjHiAE45AMZctdC0uwB8AUA&cache=NoXSA)


### 1.3. If-Then-Else (Compact Assembly Version)

**Example:**

```asm
.text
main:
        # int a = 1;
        # int b = 2;
        #
        li      t1, 1
        li      t2, 2

        # // if-then-else
if_3:   # if (a < b)
        bge     t1, t2, else_3

then_3: # {
        #     // action 1
        #     <assembly for action 1>
        # }
        beq     x0, x0, end_3

else_3: # else
        # {
        #     // action 2
        #     <assembly for action 2>
        # }

end_3:  # <after if-then-else code...>
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHCKs4WeAC84AIwBuFerWbt4NgfAAmMxcvnnAG0rOsRgDTHXFh5e9n72Is4a4CRaAGYAtMzQCnHQbnjQwJQxAPoAzASWseh6ADw2QhE29NAW3n5YIeCp6XkiiQp5BZoA3gHqmurRsgDGWNwK-pUDaiWyeOnUbG4AnuAxXABOuqPjxgB8fYUAvoeqbNAAjhYSAAx+t35JACatwM3QneCa76df4L1TCxDHZcCZhQHqWbzaCLFZrTbbMaghwHQEnN4KF75SKzGLiLZZBIYJIpNI1YZcJ7QWg01FqIA&cache=NoXSA)


