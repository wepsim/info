---
icon: fontawesome/solid/clipboard-check
---

# Basic Arithmetic Instructions in RISC-V

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)
+ Tutorial available for [Google colab](https://githubtocolab.com/wepsim/info/blob/master/tutorials/riscv/ws_el_basic_rv_v2.ipynb)


Contents:

+ Load and copy instructions: li, mv
+ Arithmetic instructions: add, addi, sub, mul, div, rem
+ Logic instructions: or, ori, and, andi, xor, xori
+ Shift instructions: srl, sll, sra


## 1. Load and Copy Instructions

To test arithmetic instructions, we are going to need numbers
to operate with.

Examples of arithmetic instructions start by loading two numbers
into two registers. Then, the arithmetic instruction is applied
to this pair of numbers.

So, how can we have the numbers in the registers?

### 1.1. Load Immediate: `li`

The `li` instruction is used to load an immediate value into
a register.

**Example:**

```asm
.text
main:
    li      a0, 3
    li      a1, 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOADMKtZu2rZARkMAmU6qA&cache=NoXSA)


### 1.2. Copy Value: `mv`

The `mv` instruction is used to copy the value stored in
a register into another register.

**Example:**

```asm
.text
main:
    li      a0, 3
    li      a1, 2
    mv      a0, a1
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOADMKtZu2rZARkMAmU6uoA3C+D2HrD8EA&cache=NoXSA)


## 2. Arithmetic Instructions

In general, binary arithmetic instructions take two numbers
and apply a mathematical operation to them, saving the result
in a CPU register.

Unary arithmetic instructions work in a similar way, but they
only take one number as an operand.


### 2.1. Add Two Integers: `add`, `addi`

The `add` instruction adds the contents of two CPU registers
(which could be the same register) and saves the result into
a CPU register (which could be the same as either operand).

The `addi` instruction adds the contents of one CPU register
to an immediate value, saving the result in a CPU register
(which could be the same as the source register).

**Example:**

```asm
.text
main:
    li      a0, 3
    li      a1, 2
    add     a2, a0, a1   # a2 = 3 + 2
    addi    a2, a0, 10   # a2 = 3 + 10
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOADMKtZu2rZARkMAmU5YAmji7NuG9Hq2pDg34AF5jcABqcHttWWctHXc-A3ArXR8-W0DgsKSHcCA&cache=NoXSA)


### 2.2. Subtract: `sub`

The `sub` instruction subtracts the contents of the second
source register from the contents of the first source register
and saves the result into a CPU register.

The source registers could be the same register, and the
destination register could be the same as either operand.

**Example:**

```asm
.text
main:
    li      a0, 0
    li      a1, 2
    sub     a3, a1, a0   # a3 = 2 - 0
    sub     a2, a0, a1   # a2 = 0 - 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOF0q1m7atkBGQwCYTqvO3OyAzIavvdakOFfgAvOA24AC0RvbgjmzONp7ult6+wYFeYXbaQA&cache=NoXSA)


### 2.3. Multiply: `mul`

The `mul` instruction multiplies the contents of two CPU
registers (which could be the same register) and saves the
lower bits of the result into a CPU register (which could
be the same as either operand).

> **Warning:** Be careful with possible overflow. The result
> could be outside the representation range used by the CPU.
> Only the lowest XLEN bits of the product are stored.

**Example:**

```asm
.text
main:
    li      a0, 5
    li      a1, 2
    mul     a2, a0, a1   # a2 = 5 * 2
    li      a0, 0x10000000
    li      a1, 0x10000000
    mul     a3, a0, a1   # a3 = ...
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOACsKtZu2rZARkMAmU6uot1F2bcN6PVtSHBvwALzG4ABU4Pba5q4G4LoSVrqJSboOGlquNrHxyUmpTi7asgDMHjHWPn5FgeC0talAA&cache=NoXSA)


### 2.4. Divide Signed: `div`

The `div` instruction divides the contents of two CPU registers
(which could be the same register) and saves the quotient
into a CPU register (which could be the same as either operand).

The contents of the source registers are interpreted as signed
integers. The quotient is rounded towards zero.

> **Warning:** Be careful with division by zero. In RISC-V,
> signed integer division by zero returns -1 instead of
> raising an arithmetic exception.

**Example:**

```asm
.text
main:
    li      a0, 6
    li      a1, 2
    div     a2, a0, a1   # a2 = 6 / 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOABsKtZu2rZARkMAmU6oAmlAG4XZtw3q9W1IcB7gALzG4ETg9tpAA&cache=NoXSA)


### 2.5. Remainder Signed: `rem`

The `rem` instruction divides the contents of two CPU registers
(which could be the same register) and saves the remainder
of the division into a CPU register (which could be the same
as either operand).

The contents of the source registers are interpreted as signed
integers.

> **Warning:** Be careful with division by zero. In RISC-V,
> the remainder of a division by zero is equal to the dividend.

**Example:**

```asm
.text
main:
    li      a0, 5
    li      a1, 2
    rem     a2, a0, a1   # a2 = 5 % 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOACsKtZu2rZARkMAmU6oBO0ahdm3Dez1bUhw78ABeY3AAUnB7bSA&cache=NoXSA)


## 3. Logic Instructions

### 3.1. Or: `or`, `ori`

**Example:**

```asm
.text
main:
    li      a0, 0xF875
    li      a1, 0x00FF
    or      a2, a0, a1    # a2 = 0xF875 | 0x00FF
    ori     a3, a0, 0xFF  # a3 = 0xF875 | 0x00FF
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOF0SAYgA4A7AFYVazdtWyAjIeO7dJk7dVcATg-BZACZDPVCnbRBAoPAAXiNTSytwAB8E909vcD8tbVkAZlCDBM9VKIK4kqTU9I8vbSA&cache=NoXSA)


### 3.2. And: `and`, `andi`

**Example:**

```asm
.text
main:
    li      a0, 0xF875
    li      a1, 0x00FF
    and     a2, a0, a1    # a2 = 0xF875 & 0x00FF
    andi    a3, a0, 0xFF  # a3 = 0xF875 & 0x00FF
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOF0SAYgA4A7AFYVazdtWyAjIeO7dJk7ccKAJg9kAJkM9EKdtEHAg8ABeI1NLK3AAMnj3T28ovy0dAGYQg3jPVUjZXNiixJS0jy9tIA&cache=NoXSA)


### 3.3. Xor: `xor`, `xori`

**Example:**

```asm
.text
main:
    li      a0, 0xF875
    li      a1, 0x00FF
    xor     a2, a0, a1    # a2 = 0xF875 ^ 0x00FF
    xori    a3, a0, 0xFF  # a3 = 0xF875 ^ 0x00FF
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOF0SAYgA4A7AFYVazdtWyAjIeO7dJk7dUSuAJwdZACZDPVCnbRBwYPAAXiNTSytwAD0E909vcF8-LR0AZlCDBM9VKNl8uJKk1PSPL20gA&cache=NoXSA)


## 4. Shift Instructions

### 4.1. Shift Right Logical: `srl`, `srli`

**Example:**

```asm
.text
main:
    li      a0, 0x010
    li      a1, 0x3
    srl     a2, a0, a1   # a2 = 0x010 >> 3
    srli    a2, a0, 3    # a2 = 0x010 >> 3
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOF0TdARl0q1m7atmnDxgMyXVeAE7qbsgEyG9f0zUQcB9wAF4jE3NwAD4Y8Gdtd2sdXxCDBO1g0IjjM11Y+MS1IA&cache=NoXSA)


### 4.2. Shift Left Logical: `sll`, `slli`

**Example:**

```asm
.text
main:
    li      a0, 0x010
    li      a1, 0x3
    sll     a2, a0, a1   # a2 = 0x010 << 3
    slli    a2, a0, 3    # a2 = 0x010 << 3
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOF0TdARl0q1m7atmnDxgMyXVedepuyATIb2-TaiDg3uAAvEYm5uAAPNHgztpu1jo+wQbx2kEh4cZmujFxCWpAA&cache=NoXSA)


### 4.3. Shift Right Arithmetic: `sra`, `srai`

**Example:**

```asm
.text
main:
    li      a0, 0x010
    li      a1, 0x3
    sra     a2, a0, a1   # a2 = 0x010 >> 3
    srai    a2, a0, 3    # a2 = 0x010 >> 3
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1a2QAYANOF0TdARl0q1m7atmnDxgMyXVeAE6ybsgEyG9f0zUQcB9wAF4jE3NwAD4Y8Gdtd3ltHz8DBO1g0IjjM11Y+MS1IA&cache=NoXSA)

