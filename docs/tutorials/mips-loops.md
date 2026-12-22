---
icon: fontawesome/solid/clipboard-check
---


# Loops in MIPS32

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)
+ Tutorial available for [Google colab](https://githubtocolab.com/wepsim/info/blob/master/tutorials/mips/ws_el_loop_mips_v1.ipynb)                 


Contents:

* FOR-like loop: x1 != 5
* FOR-like loop: x1 <  5
* FOR-like loop: x1 <= 5

Loop constructions translated into assembly.


## 1. Loops in Assembly

### 1.1. FOR-like Loop: `i != 5`

**Example:**

```asm
.text
main:
        # for (i = 0; i != 5; i++)
        li      $t1, 0
        li      $t2, 5

loop1:  beq     $t1, $t2, end1
        # {
        #     ...

        addi    $t1, $t1, 1
        beq     $0, $0, loop1
        # }

end1:
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHAAzLgCd0lcAF5wABgDc4QwEITAVkuUA1E6Hr1AG0PuAJFgCMADRmKu6qXmF+AEzBdiIeXFyw-gSqbNAAjr4BwdHB0AoAJv6hYZoA3qXumuq0dSJhqrKFhd6qfkHgHcEljeDpWeo+prkj4AlJvY2aAL4iBcXK6kA&cache=NoXSA)


### 1.2. FOR-like Loop: `i < 5`

**Example:**

```asm
.text
main:
        # for (i = 0; i < 5; i++)
        li      $t1, 0
        li      $t2, 5

loop2:  bge     $t1, $t2, end2
        # {
        #     ...

        addi    $t1, $t1, 1
        beq     $0, $0, loop2
        # }

end2:
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHAAzLgCd0lcAF5wABgDc4QwB5wAVkuUA1E6Hr1AG0PuAJFgCMADRmKu6qXmF+AEzBdiIeXFywUQSqbPTQvgHB0cHQCgAmUaFhmgDeJe6a6rS1ImGqsgUF3qp+QeDtwf6V6mzQAI6+pjkj4AlJxQ3gmgC+IvlFyupAA&cache=NoXSA)


### 1.3. FOR-like Loop: `i <= 5`

**Example:**

```asm
.text
main:
        # for (i = 0; i <= 5; i++)
        li      $t1, 0
        li      $t2, 5

loop3:  bgt     $t1, $t2, end3
        # {
        #     ...

        addi    $t1, $t1, 1
        beq     $0, $0, loop3
        # }

end3:
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhVa1SHAAzLgCd0lcAF5wABgDc4QwB4TAVkuUA1E6Hr1AG0PuAJFgCMADRmKu6qXmF+AEzBdiIeXFywAMwEqmz0WL4BwdHB0AoAJsmhYZoA3qXumuq0dSJhqrKFhd6qfkHgHcH+Veps0ACOvqa5o+AJSSWN4JoAviIFxcrqQA&cache=NoXSA)


