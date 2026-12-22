---
icon: fontawesome/solid/clipboard-check
---


# If-Then and If-Then-Else in MIPS32

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)
+ Tutorial available for [Google colab](https://githubtocolab.com/wepsim/info/blob/master/tutorials/mips/ws_el_ifthenelse_mips_v1.ipynb)  


Contents:

+ if-then (full assembly version)
+ if-then (compact assembly version)
+ if-then-else (compact assembly version)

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
        li      $t1, 1
        li      $t2, 2

        # // if-then
if_1:   # if (a < b)
        #
        blt     $t1, $t2, then_1
        beq     $0, $0, end_1

then_1: # {
        #     a = b;
        move    $t1, $t2
        # }

end_1:  # <after if code...>
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHCKs4WeAC84AIwBuFerWbt4NgfAAmMxcvnnAG0rOAJFiMAaY1cLD28sewD7EWcNcBItADMAWmZoBWBKeIB9IwJLBPQ9AB4bIWjwMDK2Nx11H39wH3DwFIVsoPU2aABHCy8ABgD+gNSAEzbgFuzczQBvdrz1PUM2J2jqLgA3aFrfQbD5mIBfEVGpmMLZePEAJ3yAYy4R6FoXgD4goA&cache=NoXSA)


### 1.2. If-Then (Compact Assembly Version)

**Example:**

```asm
.text
main:
        # int a = 1;
        # int b = 2;
        #
        li      $t1, 1
        li      $t2, 2

        # // if-then
if_2:   # if (a < b)
        bge     $t1, $t2, end_2

then_2: # {
        #     a = b;
        move    $t1, $t2
        # }

end_2:  # <after if code...>
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHCKs4WeAC84AIwBuFerWbt4NgfAAmMxcvnnAG0rOAJFiMAaY1cLD28sewD7EWcNcBItADMAWmZoBWBKeIB9ewJLBPQ9AB4bIWibemgLH39wH3DwVIATbJEUhWzczQBvIPVNdT1DNido6i4AN0q1aoC63ryAXxEmjpjC2XjxACd8gGMuRuhaY4A+IKA&cache=NoXSA)


### 1.3. If-Then-Else (Compact Assembly Version)

**Example:**

```asm
.text
main:
        # int a = 1;
        # int b = 2;
        #
        li      $t1, 1
        li      $t2, 2

        # // if-then-else
if_3:   # if (a < b)
        bge     $t1, $t2, else_3

then_3: # {
        #     // action 1
        #     <assembly for action 1>
        # }
        beq     $0, $0, end_3

else_3: # else
        # {
        #     // action 2
        #     <assembly for action 2>
        # }

end_3:  # <after if-then-else code...>
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHCKs4WeAC84AIwBuFerWbt4NgfAAmMxcvnnAG0rOAJFiMAaY1cLD28sewD7EWcNcBItADMAWmZoBUToNzxoYEp4gH0AZgJLBPQ9AB4bIWibemgLH39wH3DwDKzCkRSFQuLNAG8g9U11ONkAYyxuBUCakbVy2Tws6jY3AE9weK4AJ11J6eMAPiGSgF9T1TZoAEcGgAYAr0e2hQATTuB26F7wTW-Ln9wIM5hYxgcuDNIqD1ItltBVhstrt9lNIQ4TqCLl93r8gYt4uI9rlkhhUulMvVxlw3tBaPTMWogA&cache=NoXSA)


