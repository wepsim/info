---
icon: fontawesome/solid/clipboard-check
---


# Basic Floating-Point Instructions in RISC-V

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)


Contents:

+ Introduction to Floating-Point Numbers
+ Load, Store and Copy Instructions
+ Floating-Point Arithmetic Instructions
+ Floating-Point Comparison Instructions
+ Conversion Instructions
+ Special Floating-Point Values
+ Floating-Point Precision and Rounding
+ Putting Everything Together
+ Summary of Basic Floating-Point Instructions


## 1. Introduction to Floating-Point Numbers

So far, we have worked with integer numbers. However, many
applications need to operate with fractional numbers, such as
3.5, -2.75 or 0.125.

The RISC-V F extension provides instructions to operate with
single-precision floating-point numbers (32 bits), following
the IEEE 754 standard.

RISC-V provides 32 floating-point registers (`f0` to `f31`),
in addition to the 32 integer registers (`x0` to `x31`).

Floating-point registers also have ABI names, such as `ft0`,
`ft1`, `fa0`, `fa1`, etc.

Most single-precision floating-point instructions use the
`.s` suffix.

## 2. Load, Store and Copy Instructions

To test floating-point arithmetic instructions, we are going
to need floating-point numbers in floating-point registers.

So, how can we load, store and copy these numbers?

### 2.1. Load Floating-Point Value: `flw`

The `flw` instruction is used to load a 32-bit floating-point
value from memory into a floating-point register.

The `.float` directive can be used to define floating-point
values in the data segment.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)    # fa0 = 3.5

    la      t0, num2
    flw     fa1, 0(t0)    # fa1 = 2.0
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 2.2. Store Floating-Point Value: `fsw`

The `fsw` instruction is used to store a 32-bit floating-point
value from a floating-point register into memory.

**Example:**

```asm
.data
    num1:   .float 3.5
    result: .float 0.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)    # fa0 = 3.5

    la      t0, result
    fsw     fa0, 0(t0)    # result = 3.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 2.3. Load a Floating-Point Bit Pattern: `fmv.w.x`

The `fmv.w.x` instruction copies a 32-bit bit pattern from
an integer register into a floating-point register.

This instruction does not perform a numerical conversion.

For example, the hexadecimal value `0x40600000` represents
the floating-point number 3.5 in IEEE 754 single precision.

**Example:**

```asm
.text
main:
    li       a0, 0x40600000
    fmv.w.x  fa0, a0       # fa0 = 3.5

    li       a1, 0x40000000
    fmv.w.x  fa1, a1       # fa1 = 2.0
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 2.4. Copy Floating-Point Value: `fmv.s`

The `fmv.s` pseudoinstruction copies a floating-point value
from one floating-point register into another.

It is implemented using the `fsgnj.s` instruction with
both source operands referring to the same register.

**Example:**

```asm
.text
main:
    li       a0, 0x40600000
    fmv.w.x  fa0, a0

    fmv.s    fa1, fa0      # fa1 = 3.5

    fsgnj.s  fa2, fa0, fa0 # fa2 = 3.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

## 3. Floating-Point Arithmetic Instructions

Floating-point arithmetic instructions operate on floating-point
registers and store their results in floating-point registers.

Unlike integer arithmetic instructions, these instructions
operate on numbers represented using the IEEE 754 format.

### 3.1. Add: `fadd.s`

The `fadd.s` instruction adds two single-precision floating-point
numbers.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    fadd.s  fa2, fa0, fa1  # fa2 = 3.5 + 2.0 = 5.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.2. Subtract: `fsub.s`

The `fsub.s` instruction subtracts the second floating-point
operand from the first floating-point operand.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    fsub.s  fa2, fa0, fa1  # fa2 = 3.5 - 2.0 = 1.5
    fsub.s  fa3, fa1, fa0  # fa3 = 2.0 - 3.5 = -1.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.3. Multiply: `fmul.s`

The `fmul.s` instruction multiplies two single-precision
floating-point numbers.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    fmul.s  fa2, fa0, fa1  # fa2 = 3.5 * 2.0 = 7.0
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.4. Divide: `fdiv.s`

The `fdiv.s` instruction divides the first floating-point
operand by the second floating-point operand.

Unlike integer division, floating-point division can produce
a fractional result.

**Example:**

```asm
.data
    num1: .float 7.0
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    fdiv.s  fa2, fa0, fa1  # fa2 = 7.0 / 2.0 = 3.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.5. Square Root: `fsqrt.s`

The `fsqrt.s` instruction computes the square root of
a single-precision floating-point number.

**Example:**

```asm
.data
    num1: .float 6.25

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    fsqrt.s fa1, fa0       # fa1 = sqrt(6.25) = 2.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.6. Minimum and Maximum: `fmin.s`, `fmax.s`

The `fmin.s` instruction selects the minimum of two
floating-point numbers.

The `fmax.s` instruction selects the maximum of two
floating-point numbers.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    fmin.s  fa2, fa0, fa1  # fa2 = min(3.5, 2.0) = 2.0
    fmax.s  fa3, fa0, fa1  # fa3 = max(3.5, 2.0) = 3.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.7. Negate and Absolute Value: `fneg.s`, `fabs.s`

The `fneg.s` pseudoinstruction changes the sign of a
floating-point number.

The `fabs.s` pseudoinstruction clears the sign bit of a
floating-point number.

**Example:**

```asm
.data
    num1: .float -3.5

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    fneg.s  fa1, fa0       # fa1 = 3.5
    fabs.s  fa2, fa0       # fa2 = 3.5
    fneg.s  fa3, fa2       # fa3 = -3.5
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

## 4. Floating-Point Comparison Instructions

Floating-point comparison instructions compare two
floating-point registers and store a Boolean result
in an integer register:

* `1` if the condition is true.
* `0` if the condition is false.

### 4.1. Equal: `feq.s`

The `feq.s` instruction checks whether two floating-point
numbers are equal.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    feq.s   a0, fa0, fa1   # a0 = (3.5 == 2.0) = 0
    feq.s   a1, fa0, fa0   # a1 = (3.5 == 3.5) = 1
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 4.2. Less Than: `flt.s`

The `flt.s` instruction checks whether the first
floating-point operand is less than the second one.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    flt.s   a0, fa0, fa1   # a0 = (3.5 < 2.0) = 0
    flt.s   a1, fa1, fa0   # a1 = (2.0 < 3.5) = 1
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 4.3. Less Than or Equal: `fle.s`

The `fle.s` instruction checks whether the first
floating-point operand is less than or equal to
the second one.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    fle.s   a0, fa0, fa1   # a0 = (3.5 <= 2.0) = 0
    fle.s   a1, fa1, fa0   # a1 = (2.0 <= 3.5) = 1
    fle.s   a2, fa0, fa0   # a2 = (3.5 <= 3.5) = 1
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 4.4. IF-THEN-ELSE with Floating-Point Numbers

Floating-point comparison instructions can be combined
with integer branch instructions to implement conditional
statements.

**Example:**

```asm
.data
    num1: .float 3.5
    num2: .float 2.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

if_1:   # if (fa0 < fa1)
        flt.s   t1, fa0, fa1
        beq     t1, x0, else_1

then_1: # {
        #     fa2 = fa0;
        fmv.s   fa2, fa0
        # }
        beq     x0, x0, end_1

else_1: # else
        # {
        #     fa2 = fa1;
        fmv.s   fa2, fa1
        # }

end_1:  # fa2 = 2.0
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

## 5. Conversion Instructions

Integer numbers and floating-point numbers use different
binary representations.

RISC-V provides instructions to convert numbers from one
representation into another.

### 5.1. Convert Integer to Floating-Point: `fcvt.s.w`

The `fcvt.s.w` instruction converts a signed 32-bit integer
into a single-precision floating-point number.

**Example:**

```asm
.text
main:
    li        a0, 5
    fcvt.s.w  fa0, a0      # fa0 = 5.0

    li        a1, -3
    fcvt.s.w  fa1, a1      # fa1 = -3.0

    fadd.s    fa2, fa0, fa1 # fa2 = 2.0
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 5.2. Convert Floating-Point to Integer: `fcvt.w.s`

The `fcvt.w.s` instruction converts a single-precision
floating-point number into a signed 32-bit integer.

The result depends on the selected rounding mode.

The `rtz` rounding mode (Round Towards Zero) discards
the fractional part of the number.

**Example:**

```asm
.data
    num1: .float 3.75
    num2: .float -3.75

.text
main:
    la        t0, num1
    flw       fa0, 0(t0)

    la        t0, num2
    flw       fa1, 0(t0)

    fcvt.w.s  a0, fa0, rtz  # a0 = 3
    fcvt.w.s  a1, fa1, rtz  # a1 = -3
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 5.3. Copy versus Convert: `fmv.w.x`, `fmv.x.w`, `fcvt.s.w`

It is important to distinguish between copying a binary
representation and converting a numerical value.

* `fmv.w.x` copies bits from an integer register into a
  floating-point register.
* `fmv.x.w` copies bits from a floating-point register
  into an integer register.
* `fcvt.s.w` converts an integer number into a
  floating-point number.

**Example:**

```asm
.text
main:
    li        a0, 5

    fcvt.s.w  fa0, a0     # fa0 = 5.0
    fmv.w.x   fa1, a0     # fa1 = IEEE 754 bits 0x00000005

    fmv.x.w   a1, fa0     # a1 = 0x40A00000
    fmv.x.w   a2, fa1     # a2 = 0x00000005
```

Notice that copying the integer bit pattern `0x00000005`
into a floating-point register does not produce the
floating-point number 5.0.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

## 6. Special Floating-Point Values

The IEEE 754 standard defines several special values,
including:

* Positive and negative zero.
* Positive and negative infinity.
* NaN (Not a Number).
* Subnormal numbers.

### 6.1. Division by Zero

Floating-point division by zero does not necessarily
produce the same result as integer division by zero.

For example:

* `1.0 / 0.0` produces positive infinity.
* `-1.0 / 0.0` produces negative infinity.
* `0.0 / 0.0` produces NaN.

**Example:**

```asm
.data
    num1: .float 1.0
    num2: .float -1.0
    zero: .float 0.0

.text
main:
    la      t0, num1
    flw     fa0, 0(t0)

    la      t0, num2
    flw     fa1, 0(t0)

    la      t0, zero
    flw     fa2, 0(t0)

    fdiv.s  fa3, fa0, fa2  # fa3 = +Infinity
    fdiv.s  fa4, fa1, fa2  # fa4 = -Infinity
    fdiv.s  fa5, fa2, fa2  # fa5 = NaN
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 6.2. Classify Floating-Point Numbers: `fclass.s`

The `fclass.s` instruction identifies the category of
a floating-point number.

The result is a bit mask stored in an integer register.

| Bit | Floating-point category |
| --- | --- |
| 0 | Negative infinity |
| 1 | Negative normal number |
| 2 | Negative subnormal number |
| 3 | Negative zero |
| 4 | Positive zero |
| 5 | Positive subnormal number |
| 6 | Positive normal number |
| 7 | Positive infinity |
| 8 | Signaling NaN |
| 9 | Quiet NaN |

**Example:**

```asm
.text
main:
    li       t0, 0x40600000
    fmv.w.x  fa0, t0       # fa0 = 3.5

    li       t0, 0x7F800000
    fmv.w.x  fa1, t0       # fa1 = +Infinity

    li       t0, 0x7FC00000
    fmv.w.x  fa2, t0       # fa2 = NaN

    fclass.s a0, fa0       # a0 = 0x040
    fclass.s a1, fa1       # a1 = 0x080
    fclass.s a2, fa2       # a2 = 0x200
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

## 7. Floating-Point Precision and Rounding

Not all real numbers can be represented exactly using
a finite number of binary digits.

For example, decimal numbers such as 0.1 and 0.2
cannot be represented exactly in IEEE 754 single precision.

Therefore, some floating-point operations produce
approximations of the mathematical result.

### 7.1. Floating-Point Rounding Modes

RISC-V provides several rounding modes:

| Mode | Description |
| --- | --- |
| `rne` | Round to Nearest, ties to Even |
| `rtz` | Round Towards Zero |
| `rdn` | Round Down (towards negative infinity) |
| `rup` | Round Up (towards positive infinity) |
| `rmm` | Round to Nearest, ties to Max Magnitude |
| `dyn` | Dynamic rounding mode, selected by `frm` |

**Example:**

```asm
.data
    num1: .float 2.5

.text
main:
    la        t0, num1
    flw       fa0, 0(t0)

    fcvt.w.s  a0, fa0, rne  # a0 = 2
    fcvt.w.s  a1, fa0, rtz  # a1 = 2
    fcvt.w.s  a2, fa0, rdn  # a2 = 2
    fcvt.w.s  a3, fa0, rup  # a3 = 3
    fcvt.w.s  a4, fa0, rmm  # a4 = 3
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 8. Putting Everything Together

### 8.1. Calculate the Arithmetic Mean of Two Numbers

In this example, we are going to calculate the arithmetic
mean of two floating-point numbers:

`result = (a + b) / 2.0`

**Example:**

```asm
.data
    a:      .float 3.5
    b:      .float 2.0
    result: .float 0.0

.text
main:
    la        t0, a
    flw       fa0, 0(t0)

    la        t0, b
    flw       fa1, 0(t0)

    li        t1, 2
    fcvt.s.w  fa2, t1

    fadd.s    fa3, fa0, fa1  # fa3 = 3.5 + 2.0
    fdiv.s    fa4, fa3, fa2  # fa4 = 5.5 / 2.0

    la        t0, result
    fsw       fa4, 0(t0)    # result = 2.75
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 8.2. Calculate the Arithmetic Mean of an Array

In this example, we are going to combine integer instructions,
floating-point instructions and a FOR-like loop to calculate
the arithmetic mean of an array of floating-point numbers.

**Example:**

```asm
.data
    values: .float 1.5, 2.5, 3.5, 4.5
    result: .float 0.0

.text
main:
    la        t0, values
    li        t1, 0
    li        t2, 4

    fcvt.s.w  fa0, x0       # sum = 0.0

loop1:  # for (t1 = 0; t1 < t2; t1++)
        bge       t1, t2, end1

        # {
        flw       fa1, 0(t0)
        fadd.s    fa0, fa0, fa1

        addi      t0, t0, 4
        addi      t1, t1, 1
        beq       x0, x0, loop1
        # }

end1:
    fcvt.s.w  fa2, t2
    fdiv.s    fa3, fa0, fa2  # fa3 = 12.0 / 4.0

    la        t0, result
    fsw       fa3, 0(t0)    # result = 3.0
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 9. Summary of Basic Floating-Point Instructions

| Instruction | Description |
| --- | --- |
| `flw` | Load floating-point value |
| `fsw` | Store floating-point value |
| `fmv.s` | Copy floating-point value (pseudo) |
| `fmv.w.x` | Copy bits from integer to floating-point register |
| `fmv.x.w` | Copy bits from floating-point to integer register |
| `fadd.s` | Floating-point addition |
| `fsub.s` | Floating-point subtraction |
| `fmul.s` | Floating-point multiplication |
| `fdiv.s` | Floating-point division |
| `fsqrt.s` | Floating-point square root |
| `fmin.s` | Floating-point minimum |
| `fmax.s` | Floating-point maximum |
| `fneg.s` | Floating-point negation (pseudo) |
| `fabs.s` | Floating-point absolute value (pseudo) |
| `feq.s` | Floating-point equal comparison |
| `flt.s` | Floating-point less-than comparison |
| `fle.s` | Floating-point less-than-or-equal comparison |
| `fcvt.s.w` | Convert signed integer to floating-point |
| `fcvt.w.s` | Convert floating-point to signed integer |
| `fcvt.s.wu` | Convert unsigned integer to floating-point |
| `fcvt.wu.s` | Convert floating-point to unsigned integer |
| `fclass.s` | Classify floating-point value |


## 10. References

* [WepSIM](https://wepsim.github.io/wepsim/)
* [RISC-V F Extension for Single-Precision Floating-Point](https://docs.riscv.org/reference/isa/unpriv/f-st-ext.html)

