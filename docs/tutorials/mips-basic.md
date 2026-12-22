---
icon: fontawesome/solid/clipboard-check
---


# Basic Arithmetic Instructions in MIPS

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)
+ Available for [Google colab](https://githubtocolab.com/wepsim/info/blob/master/tutorials/mips/ws_el_basic_mips_v2.ipynb)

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

The `li` pseudoinstruction is used to load an immediate value
into a register.

**Example:**

```asm
.text
main:
    li      $a0, 3
    li      $a1, 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpwAZhVrN21XoCMxgEznVQA&cache=NoXSA)


### 1.2. Copy Value: `move`

The `move` pseudoinstruction is used to copy the value stored
in a register into another register.

**Example:**

```asm
.text
main:
    li      $a0, 3
    li      $a1, 2
    move    $a0, $a1
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpwAZhVrN21XoCMxgEznV1LgDdo2vUfC2n4IA&cache=NoXSA)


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

The operands are interpreted as signed integers.

> **Warning:** Both `add` and `addi` can raise an arithmetic
> overflow exception if the result cannot be represented
> as a signed 32-bit integer.

**Example:**

```asm
.text
main:
    li      $a0, 3
    li      $a1, 2
    add     $a2, $a0, $a1   # $a2 = 3 + 2
    addi    $a2, $a0, 10    # $a2 = 3 + 10
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpwAZhVrN21XoCMxgEznVsgCYure+8b1HwttSB+svbgALym4ADU4I7ari5ausHeBsY2+tqBnmER0elO4EA&cache=NoXSA)


### 2.2. Subtract: `sub`

The `sub` instruction subtracts the contents of the second
source register from the contents of the first source register
and saves the result into a CPU register.

The source registers could be the same register, and the
destination register could be the same as either operand.

The operands are interpreted as signed integers.

> **Warning:** The `sub` instruction can raise an arithmetic
> overflow exception if the result cannot be represented
> as a signed 32-bit integer.

**Example:**

```asm
.text
main:
    li      $a0, 0
    li      $a1, 2
    sub     $a3, $a1, $a0   # $a3 = 2 - 0
    sub     $a2, $a0, $a1   # $a2 = 0 - 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpw+lWs3bVegIzGATGdV52lvQGZjNzwbUhw78ABecDtwAFoTR3BnNldZO28jf1lrX2TQ4P1wkKigA&cache=NoXSA)


### 2.3. Multiply: `mul`

The `mul` instruction multiplies the contents of two CPU
registers (which could be the same register) and saves
the lowest 32 bits of the result into a CPU register
(which could be the same as either operand).

The operands are interpreted as signed integers.

> **Warning:** Be careful with possible overflow. The result
> could be outside the representation range used by the CPU.
> Only the lowest 32 bits of the product are stored in the
> destination register.

**Example:**

```asm
.text
main:
    li      $a0, 5
    li      $a1, 2
    mul     $a2, $a0, $a1   # $a2 = 5 * 2

    li      $a0, 0xA000
    li      $a1, 0xA000
    mul     $a3, $a0, $a1   # $a3 = 0x64000000
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpwAVhVrN21XoCMxgEznV1Fuqt77xvUfC21IX1l7cABeU3AAKnBHJw0tdwNjfQkAQX102MsEu3BktIztFzdtPQBmL0TAm39A0tDciQA2ABZ0tv1YoA&cache=NoXSA)


### 2.4. Divide Signed: `div`

The three-operand form of `div` divides the contents of
the first source register by the contents of the second
source register and saves the quotient into a CPU register.

The source registers could be the same register, and the
destination register could be the same as either operand.

The operands are interpreted as signed integers.
The quotient is rounded towards zero.

> **Warning:** Be careful with division by zero.
> Depending on the MIPS implementation and assembler,
> division by zero may produce an unpredictable result
> or trigger an exception through additional instructions.

**Example:**

```asm
.text
main:
    li      $a0, 6
    li      $a1, 2
    div     $a2, $a0, $a1   # $a2 = 6 / 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpwANhVrN21XoCMxgEznVAE0oA3K3vvG9R8LbUQf1l7cABeU3AicEdtIA&cache=NoXSA)


### 2.5. Remainder Signed: `rem`

The `rem` pseudoinstruction divides the contents of two
CPU registers and saves the remainder of the division
into a CPU register.

The source registers could be the same register, and the
destination register could be the same as either operand.

The contents of the source registers are interpreted as
signed integers.

> **Warning:** As with the `div` instruction, be careful
> with division by zero.

**Example:**

```asm
.text
main:
    li      $a0, 5
    li      $a1, 2
    rem     $a2, $a0, $a1   # $a2 = 5 % 2
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpwAVhVrN21XoCMxgEznVAJ2jUre+8b1HwttSB+svbgALym4ACk4I7aQA&cache=NoXSA)


## 3. Logic Instructions

Logic instructions perform bitwise operations on the
binary representation of the operands.

Unlike arithmetic instructions, logic instructions operate
independently on each pair of corresponding bits.

### 3.1. Or: `or`, `ori`

The `or` instruction performs a bitwise OR operation
between the contents of two CPU registers.

The `ori` instruction performs a bitwise OR operation
between the contents of a CPU register and an immediate
value.

The immediate value is zero-extended to 32 bits.

**Example:**

```asm
.text
main:
    li      $a0, 0xF875
    li      $a1, 0x00FF
    or      $a2, $a0, $a1   # $a2 = 0xF875 | 0x00FF
    ori     $a3, $a0, 0xFF  # $a3 = 0xF875 | 0x00FF
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpw+iQDEAHAHYArCrWbtqvQEZjp-frNn7qrgCcncD0AJmM9I2DZFzUQKJDwAF4Tc2sbcAAfFM9vX3AArW09AGZwg3dzM1U4kqSUy1tM7K8fbSA&cache=NoXSA)


### 3.2. And: `and`, `andi`

The `and` instruction performs a bitwise AND operation
between the contents of two CPU registers.

The `andi` instruction performs a bitwise AND operation
between the contents of a CPU register and an immediate
value.

The immediate value is zero-extended to 32 bits.

**Example:**

```asm
.text
main:
    li      $a0, 0xF875
    li      $a1, 0x00FF
    and     $a2, $a0, $a1   # $a2 = 0xF875 & 0x00FF
    andi    $a3, $a0, 0xFF  # $a3 = 0xF875 & 0x00FF
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpw+iQDEAHAHYArCrWbtqvQEZjp-frNn7q2QoATJz0AJmM9I3BXNRAo2RDwAF4Tc2sbcAAyFM9vX3B-AK1dWQBmcIN3czNVWL0SpJTLW0zsrx9tIA&cache=NoXSA)


### 3.3. Xor: `xor`, `xori`

The `xor` instruction performs a bitwise exclusive OR
operation between the contents of two CPU registers.

The `xori` instruction performs a bitwise exclusive OR
operation between the contents of a CPU register and
an immediate value.

The immediate value is zero-extended to 32 bits.

**Example:**

```asm
.text
main:
    li      $a0, 0xF875
    li      $a1, 0x00FF
    xor     $a2, $a0, $a1   # $a2 = 0xF875 ^ 0x00FF
    xori    $a3, $a0, 0xFF  # $a3 = 0xF875 ^ 0x00FF
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpw+iQDEAHAHYArCrWbtqvQEZjp-frNn7qiVwAnJz0AJmM9I3BXNRAo2RDwAF4Tc2sbcAA9FM9vX3B-AK1dWQBmcIN3czNVWL0SpJTLW0zsrx9tIA&cache=NoXSA)


## 4. Shift Instructions

Shift instructions move the bits of a CPU register
to the left or to the right by a specified number
of positions.

The bits shifted outside the register are discarded.

For logical shift instructions, the vacant bit positions
are filled with zeros.

### 4.1. Shift Right Logical: `srl`

The `srl` instruction shifts the bits of a CPU register
to the right by a specified number of positions.

The vacant bits on the left are filled with zeros.

The shift amount is an immediate value ranging from
0 to 31.

For unsigned integers, shifting right by `n` positions
is equivalent to integer division by `2^n`.

**Example:**

```asm
.text
main:
    li      $a0, 0x010
    srl     $a2, $a0, 3    # $a2 = 0x010 >> 3 = 0x002
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpw+ifoCM+lWrwAnddvB6ATMb1HwAZm0gns5+AAvCZmluAAfOFeQSH6+s7WqkA&cache=NoXSA)


### 4.2. Shift Left Logical: `sll`

The `sll` instruction shifts the bits of a CPU register
to the left by a specified number of positions.

The vacant bits on the right are filled with zeros.

The shift amount is an immediate value ranging from
0 to 31.

Shifting left by `n` positions is equivalent to
multiplication by `2^n`, provided that no significant
bits are lost.

**Example:**

```asm
.text
main:
    li      $a0, 0x010
    sll     $a2, $a0, 3    # $a2 = 0x010 << 3 = 0x080
```

[click here to test in WepSIM](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&example=0&simulator=assembly:registers&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0s0AB5Zg1AIaUAdgWDhV4ADaU1agCSyADABpw+ifoCM+lWrzr128HoBMxvUfABmbSEeyn4AF4TM0twAB4wz0Dg-QAOK20gA&cache=NoXSA)


