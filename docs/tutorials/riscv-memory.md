---
icon: fontawesome/solid/clipboard-check
---


# Basic Memory Access Instructions in RISC-V

+ Authors: **Alejandro Calderón Mateos & Felix García Carballeira**
+ License: [GPLv3.0](https://github.com/wepsim/wepsim.github.io/blob/master/LICENSE)

Content:

+ Introduction to Memory Access
+ Memory Addressing
+ Load and store Instructions
+ Working with variables in Memory
+ Memory Alignment and Endianness
+ Working with Arrays, Matrices, and Strings
+ Common Programming Errors


## 1. Introduction to Memory Access

So far, we have worked mainly with numbers stored in CPU
registers. However, the number of CPU registers is limited,
and programs usually need to work with much larger amounts
of data.

Main memory allows programs to store and retrieve data,
including variables, arrays, matrices and strings.

RISC-V is a load-store architecture. This means that:

* Load instructions transfer data from memory to CPU registers.
* Store instructions transfer data from CPU registers to memory.
* Arithmetic and logic instructions operate on CPU registers,
  rather than directly on memory.

For example, to add two numbers stored in memory, we need to:

1. Load both numbers from memory into CPU registers.
2. Add the contents of the CPU registers.
3. Store the result back into memory, if necessary.

### 1.1. Memory Organization

RISC-V uses byte-addressable memory. Each memory address
identifies one byte (8 bits).

In RV32I, integer registers are 32 bits wide, and memory
access instructions can operate with different data sizes:

| Data type | Size (bits) | Size (bytes) |
| --- | ---: | ---: |
| Byte | 8 | 1 |
| Halfword | 16 | 2 |
| Word | 32 | 4 |

For example, an array of four words occupies 16 consecutive
bytes in memory.

If the first word is stored at address `0x1000`, the following
words are stored at addresses `0x1004`, `0x1008` and `0x100C`.

### 1.2. Data and Text Segments

Assembly programs usually contain two main segments:

* `.data`: contains variables and other initialized data.
* `.text`: contains executable assembly instructions.

The assembler provides several directives to define data
in memory:

| Directive | Description |
| --- | --- |
| `.byte` | Define one or more 8-bit values |
| `.half` | Define one or more 16-bit values |
| `.word` | Define one or more 32-bit values |
| `.space` | Reserve a number of bytes |
| `.ascii` | Define a string without a null terminator |
| `.asciz` | Define a null-terminated string |
| `.align` | Align data in memory |

**Example:**

```asm
.data
    var1:   .word 10
    var2:   .word 20
    vector: .word 1, 2, 3, 4
    buffer: .space 16
    msg:    .asciz "Hello RISC-V"

.text
main:
    la      a0, var1
    la      a1, var2
    la      a2, vector
    la      a3, buffer
    la      a4, msg
```

The labels `var1`, `var2`, `vector`, `buffer` and `msg`
represent memory addresses.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 2. Memory Addressing

### 2.1. Load Address: `la`

The `la` pseudoinstruction is used to load the memory
address associated with a label into a CPU register.

Notice that `la` loads the address of a variable,
not the value stored at that address.

**Example:**

```asm
.data
    var1: .word 10
    var2: .word 20

.text
main:
    la      a0, var1     # a0 = address of var1
    la      a1, var2     # a1 = address of var2

    sub     a2, a1, a0   # a2 = 4
```

Since each word occupies four bytes, the difference
between these two memory addresses is four.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 2.2. Base Register and Offset Addressing

RISC-V load and store instructions use a memory address
calculated by adding an immediate offset to the contents
of a CPU register.

The general syntax is:

```asm
    load_instruction  rd, offset(rs1)
    store_instruction rs2, offset(rs1)
```

Where:

* `rd` is the destination register for a load instruction.
* `rs2` is the source register for a store instruction.
* `rs1` is the base address register.
* `offset` is a signed 12-bit immediate value.

The effective memory address is calculated as:

`address = rs1 + offset`

The offset is expressed in bytes, regardless of the size
of the data being accessed.

**Example:**

```asm
.data
    vector: .word 10, 20, 30, 40

.text
main:
    la      t0, vector

    lw      a0, 0(t0)    # a0 = 10
    lw      a1, 4(t0)    # a1 = 20
    lw      a2, 8(t0)    # a2 = 30
    lw      a3, 12(t0)   # a3 = 40
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 3. Load Instructions

Load instructions transfer data from memory into a CPU
register.

Depending on the instruction, the CPU loads a word,
a halfword or a byte.

### 3.1. Load Word: `lw`

The `lw` instruction loads a 32-bit word from memory
into a CPU register.

In RV32I, the size of a word is the same as the size
of an integer CPU register.

**Example:**

```asm
.data
    num1: .word 10
    num2: .word 20

.text
main:
    la      t0, num1
    lw      a0, 0(t0)    # a0 = 10

    la      t0, num2
    lw      a1, 0(t0)    # a1 = 20

    add     a2, a0, a1   # a2 = 30
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.2. Load Halfword Signed: `lh`

The `lh` instruction loads a 16-bit halfword from memory
into a CPU register.

Since an RV32I CPU register is 32 bits wide, the loaded
value is sign-extended to 32 bits.

**Example:**

```asm
.data
    vector: .half 100, -100, 200, -200

.text
main:
    la      t0, vector

    lh      a0, 0(t0)    # a0 = 100
    lh      a1, 2(t0)    # a1 = -100
    lh      a2, 4(t0)    # a2 = 200
    lh      a3, 6(t0)    # a3 = -200
```

Notice that consecutive halfwords are separated by
two bytes.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.3. Load Halfword Unsigned: `lhu`

The `lhu` instruction loads a 16-bit halfword from memory
into a CPU register.

Unlike `lh`, the loaded value is zero-extended to 32 bits.

**Example:**

```asm
.data
    num1: .half 0xFFFF
    num2: .half 0x8000

.text
main:
    la      t0, num1

    lh      a0, 0(t0)    # a0 = 0xFFFFFFFF = -1
    lhu     a1, 0(t0)    # a1 = 0x0000FFFF = 65535

    la      t0, num2

    lh      a2, 0(t0)    # a2 = 0xFFFF8000 = -32768
    lhu     a3, 0(t0)    # a3 = 0x00008000 = 32768
```

Both instructions load the same bits from memory, but
they extend those bits in different ways.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.4. Load Byte Signed: `lb`

The `lb` instruction loads an 8-bit byte from memory
into a CPU register.

The loaded value is sign-extended to 32 bits.

**Example:**

```asm
.data
    vector: .byte 10, -10, 20, -20

.text
main:
    la      t0, vector

    lb      a0, 0(t0)    # a0 = 10
    lb      a1, 1(t0)    # a1 = -10
    lb      a2, 2(t0)    # a2 = 20
    lb      a3, 3(t0)    # a3 = -20
```

Notice that consecutive bytes are separated by one byte.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.5. Load Byte Unsigned: `lbu`

The `lbu` instruction loads an 8-bit byte from memory
into a CPU register.

Unlike `lb`, the loaded value is zero-extended to 32 bits.

**Example:**

```asm
.data
    num1: .byte 0xFF
    num2: .byte 0x80

.text
main:
    la      t0, num1

    lb      a0, 0(t0)    # a0 = 0xFFFFFFFF = -1
    lbu     a1, 0(t0)    # a1 = 0x000000FF = 255

    la      t0, num2

    lb      a2, 0(t0)    # a2 = 0xFFFFFF80 = -128
    lbu     a3, 0(t0)    # a3 = 0x00000080 = 128
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 3.6. Sign Extension versus Zero Extension

When loading a value smaller than the size of a CPU
register, RISC-V needs to fill the remaining bits.

There are two alternatives:

* Sign extension: copy the most significant bit of the
  loaded value into the remaining bits.
* Zero extension: fill the remaining bits with zeros.

For example, when loading the byte `0xF5`:

```text
Memory byte:

                    11110101

Sign extension (lb):

11111111 11111111 11111111 11110101

Zero extension (lbu):

00000000 00000000 00000000 11110101
```

The resulting values are:

| Instruction | Register value | Decimal value |
| --- | --- | ---: |
| `lb` | `0xFFFFFFF5` | -11 |
| `lbu` | `0x000000F5` | 245 |

**Example:**

```asm
.data
    num1: .byte 0xF5

.text
main:
    la      t0, num1

    lb      a0, 0(t0)    # a0 = -11
    lbu     a1, 0(t0)    # a1 = 245
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 4. Store Instructions

Store instructions transfer data from a CPU register
into memory.

Depending on the instruction, the CPU stores a word,
a halfword or a byte.

Unlike load instructions, store instructions do not
perform sign extension or zero extension.

### 4.1. Store Word: `sw`

The `sw` instruction stores the 32 bits of an integer
CPU register into memory.

**Example:**

```asm
.data
    result: .word 0

.text
main:
    li      a0, 1234

    la      t0, result
    sw      a0, 0(t0)    # result = 1234

    lw      a1, 0(t0)    # a1 = 1234
```

The `lw` instruction allows us to verify that the value
has been correctly stored in memory.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 4.2. Store Halfword: `sh`

The `sh` instruction stores the lowest 16 bits of
a CPU register into memory.

The remaining bits of the CPU register are ignored.

**Example:**

```asm
.data
    result: .half 0

.text
main:
    li      a0, 0x1234ABCD

    la      t0, result
    sh      a0, 0(t0)    # result = 0xABCD

    lhu     a1, 0(t0)    # a1 = 0x0000ABCD
    lh      a2, 0(t0)    # a2 = 0xFFFFABCD
```

Notice that only the lowest 16 bits (`0xABCD`) are
stored in memory.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 4.3. Store Byte: `sb`

The `sb` instruction stores the lowest 8 bits of
a CPU register into memory.

The remaining bits of the CPU register are ignored.

**Example:**

```asm
.data
    result: .byte 0

.text
main:
    li      a0, 0x123456AB

    la      t0, result
    sb      a0, 0(t0)    # result = 0xAB

    lbu     a1, 0(t0)    # a1 = 0x000000AB
    lb      a2, 0(t0)    # a2 = 0xFFFFFFAB
```

Notice that only the lowest 8 bits (`0xAB`) are
stored in memory.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 4.4. Partial Modification of a Word

Store byte and store halfword instructions can be used
to modify only part of a word stored in memory.

The remaining bytes in memory are not modified.

Assuming a little-endian memory organization:

**Example:**

```asm
.data
    num1: .word 0x12345678

.text
main:
    la      t0, num1

    lw      a0, 0(t0)    # a0 = 0x12345678

    li      t1, 0xAB
    sb      t1, 0(t0)

    lw      a1, 0(t0)    # a1 = 0x123456AB

    li      t1, 0xCDEF
    sh      t1, 2(t0)

    lw      a2, 0(t0)    # a2 = 0xCDEF56AB
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 5. Working with Variables in Memory

### 5.1. Copy a Variable

Since RISC-V is a load-store architecture, copying
a variable from one memory address to another requires
at least one load instruction and one store instruction.

**Example:**

```asm
.data
    a: .word 10
    b: .word 0

.text
main:
    # b = a;

    la      t0, a
    lw      a0, 0(t0)

    la      t0, b
    sw      a0, 0(t0)

    lw      a1, 0(t0)    # a1 = 10
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 5.2. Add Two Variables

To add two variables stored in memory, we first need
to load them into CPU registers.

Then, we perform the arithmetic operation and store
the result back into memory.

**Example:**

```asm
.data
    a: .word 10
    b: .word 20
    c: .word 0

.text
main:
    # c = a + b;

    la      t0, a
    lw      a0, 0(t0)

    la      t0, b
    lw      a1, 0(t0)

    add     a2, a0, a1   # a2 = 30

    la      t0, c
    sw      a2, 0(t0)    # c = 30
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 5.3. Increment a Variable

To modify a variable stored in memory, we usually
perform three operations:

1. Load the variable from memory.
2. Modify its value in a CPU register.
3. Store the modified value back into memory.

**Example:**

```asm
.data
    counter: .word 10

.text
main:
    # counter++;

    la      t0, counter
    lw      a0, 0(t0)

    addi    a0, a0, 1

    sw      a0, 0(t0)    # counter = 11
```

This sequence is an example of a read-modify-write
operation. It is not an atomic operation.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 5.4. Swap Two Variables

In this example, we are going to exchange the values
of two variables stored in memory.

**Example:**

```asm
.data
    a: .word 10
    b: .word 20

.text
main:
    la      t0, a
    la      t1, b

    lw      a0, 0(t0)    # a0 = 10
    lw      a1, 0(t1)    # a1 = 20

    sw      a1, 0(t0)    # a = 20
    sw      a0, 0(t1)    # b = 10

    lw      a2, 0(t0)    # a2 = 20
    lw      a3, 0(t1)    # a3 = 10
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 6. Memory Alignment and Endianness

### 6.1. Memory Alignment

A memory access is naturally aligned when the memory
address is a multiple of the size of the data being
accessed.

For example:

* A byte can be stored at any memory address.
* A halfword is naturally aligned at an address
  that is a multiple of two.
* A word is naturally aligned at an address
  that is a multiple of four.

| Address | Byte aligned | Halfword aligned | Word aligned |
| --- | --- | --- | --- |
| `0x1000` | Yes | Yes | Yes |
| `0x1001` | Yes | No | No |
| `0x1002` | Yes | Yes | No |
| `0x1003` | Yes | No | No |
| `0x1004` | Yes | Yes | Yes |

Depending on the RISC-V execution environment,
misaligned memory accesses may be supported or may
raise an exception.

Naturally aligned accesses are recommended for
portable and efficient programs.

The `.align` assembler directive can be used to
align data in memory.

In the usual RISC-V assembler convention, `.align 2`
aligns the following data to a multiple of 2^2 bytes.

**Example:**

```asm
.data
    var1: .byte 0x12

    .align 2
    var2: .word 0x12345678

.text
main:
    la      a0, var1
    la      a1, var2

    lbu     a2, 0(a0)    # a2 = 0x12
    lw      a3, 0(a1)    # a3 = 0x12345678

    andi    a4, a1, 3   # a4 = 0 (word aligned)
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 6.2. Little-Endian Memory Organization

Endianness defines the order in which the bytes of
a multi-byte value are stored in memory.

In a little-endian memory organization, the least
significant byte is stored at the lowest memory address.

For example, consider the word `0x12345678` stored
at memory address `0x1000`.

```text
Memory address    Byte
--------------    ----
0x1000            0x78
0x1001            0x56
0x1002            0x34
0x1003            0x12
```

**Example:**

```asm
.data
    num1: .word 0x12345678

.text
main:
    la      t0, num1

    lw      a0, 0(t0)    # a0 = 0x12345678

    lbu     a1, 0(t0)    # a1 = 0x78
    lbu     a2, 1(t0)    # a2 = 0x56
    lbu     a3, 2(t0)    # a3 = 0x34
    lbu     a4, 3(t0)    # a4 = 0x12

    lhu     a5, 0(t0)    # a5 = 0x5678
    lhu     a6, 2(t0)    # a6 = 0x1234
```

The expected results assume a little-endian
execution environment.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 6.3. Build a Word Using Store Byte Instructions

In this example, we are going to build a 32-bit word
by storing four individual bytes in memory.

**Example:**

```asm
.data
    result: .word 0

.text
main:
    la      t0, result

    li      t1, 0x78
    sb      t1, 0(t0)

    li      t1, 0x56
    sb      t1, 1(t0)

    li      t1, 0x34
    sb      t1, 2(t0)

    li      t1, 0x12
    sb      t1, 3(t0)

    lw      a0, 0(t0)    # a0 = 0x12345678
```

The expected result assumes a little-endian
memory organization.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 7. Working with Arrays

An array is a collection of elements of the same
size stored at consecutive memory addresses.

The address of an array element can be calculated as:

`address = base_address + index * element_size`

Array indices start at zero.

For an array of 32-bit integers:

`address = base_address + index * 4`

### 7.1. Access Array Elements Using Constant Offsets

When the index of an array element is known at
assembly time, we can use a constant offset.

**Example:**

```asm
.data
    vector: .word 10, 20, 30, 40, 50

.text
main:
    la      t0, vector

    lw      a0, 0(t0)    # a0 = vector[0] = 10
    lw      a1, 4(t0)    # a1 = vector[1] = 20
    lw      a2, 8(t0)    # a2 = vector[2] = 30
    lw      a3, 12(t0)   # a3 = vector[3] = 40
    lw      a4, 16(t0)   # a4 = vector[4] = 50
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.2. Access Array Elements Using a Variable Index

When the index of an array element is stored in
a CPU register, we need to calculate its address.

For an array of words, the index must be multiplied
by four.

The `slli` instruction can be used to multiply an
integer by a power of two.

**Example:**

```asm
.data
    vector: .word 10, 20, 30, 40, 50

.text
main:
    la      t0, vector

    li      t1, 3        # index = 3

    slli    t2, t1, 2    # offset = index * 4
    add     t3, t0, t2   # address = vector + offset

    lw      a0, 0(t3)    # a0 = vector[3] = 40
```

Notice that RISC-V load and store instructions do not
directly support a register-based offset. The effective
address must be calculated using arithmetic instructions.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.3. Modify an Array Element

The same address calculation can be used to store
a new value into an array element.

**Example:**

```asm
.data
    vector: .word 10, 20, 30, 40, 50

.text
main:
    # vector[2] = 100;

    la      t0, vector
    li      t1, 2

    slli    t2, t1, 2
    add     t3, t0, t2

    li      a0, 100
    sw      a0, 0(t3)

    lw      a1, 8(t0)    # a1 = vector[2] = 100
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.4. Traverse an Array Using an Index

In this example, we are going to calculate the sum
of all the elements of an array using a FOR-like loop.

**Example:**

```asm
.data
    vector: .word 10, 20, 30, 40, 50
    result: .word 0

.text
main:
    la      t0, vector
    li      t1, 0        # i = 0
    li      t2, 5        # number of elements
    li      a0, 0        # sum = 0

loop1:  # for (i = 0; i < 5; i++)
        bge     t1, t2, end1

        # {
        #     sum = sum + vector[i];

        slli    t3, t1, 2
        add     t4, t0, t3
        lw      a1, 0(t4)

        add     a0, a0, a1

        addi    t1, t1, 1
        beq     x0, x0, loop1
        # }

end1:
    la      t0, result
    sw      a0, 0(t0)    # result = 150
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.5. Traverse an Array Using a Pointer

Instead of calculating the address of each array
element using an index, we can use a pointer.

A pointer is a value that represents a memory address.

To access the next element of an array of words,
we increment the pointer by four bytes.

**Example:**

```asm
.data
    vector: .word 10, 20, 30, 40, 50
    result: .word 0

.text
main:
    la      t0, vector   # pointer to first element
    li      t1, 0        # i = 0
    li      t2, 5        # number of elements
    li      a0, 0        # sum = 0

loop1:  # for (i = 0; i < 5; i++)
        bge     t1, t2, end1

        # {
        lw      a1, 0(t0)
        add     a0, a0, a1

        addi    t0, t0, 4
        addi    t1, t1, 1
        beq     x0, x0, loop1
        # }

end1:
    la      t0, result
    sw      a0, 0(t0)    # result = 150
```

Compared with the previous example, this version
does not need to multiply the index by four
during each iteration.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.6. Initialize an Array

In this example, we are going to initialize an array
with the values 0, 1, 2, 3 and 4.

**Example:**

```asm
.data
    .align 2
    vector: .space 20

.text
main:
    la      t0, vector
    li      t1, 0
    li      t2, 5

loop1:  # for (i = 0; i < 5; i++)
        bge     t1, t2, end1

        # {
        #     vector[i] = i;

        sw      t1, 0(t0)

        addi    t0, t0, 4
        addi    t1, t1, 1
        beq     x0, x0, loop1
        # }

end1:
    la      t0, vector

    lw      a0, 0(t0)    # a0 = 0
    lw      a1, 4(t0)    # a1 = 1
    lw      a2, 8(t0)    # a2 = 2
    lw      a3, 12(t0)   # a3 = 3
    lw      a4, 16(t0)   # a4 = 4
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.7. Copy an Array

To copy an array, we can use two pointers:

* A source pointer, used to load data.
* A destination pointer, used to store data.

Both pointers are incremented after each iteration.

**Example:**

```asm
.data
    source:      .word 10, 20, 30, 40, 50
    destination: .space 20

.text
main:
    la      t0, source
    la      t1, destination

    li      t2, 0
    li      t3, 5

loop1:  # for (i = 0; i < 5; i++)
        bge     t2, t3, end1

        # {
        #     destination[i] = source[i];

        lw      a0, 0(t0)
        sw      a0, 0(t1)

        addi    t0, t0, 4
        addi    t1, t1, 4
        addi    t2, t2, 1
        beq     x0, x0, loop1
        # }

end1:
    la      t0, destination

    lw      a0, 0(t0)    # a0 = 10
    lw      a1, 4(t0)    # a1 = 20
    lw      a2, 8(t0)    # a2 = 30
    lw      a3, 12(t0)   # a3 = 40
    lw      a4, 16(t0)   # a4 = 50
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.8. Traverse an Array of Halfwords

The size of each array element determines how much
we need to increment the memory pointer.

For an array of halfwords, the pointer must be
incremented by two bytes.

**Example:**

```asm
.data
    vector: .half 10, -20, 30, -40, 50

.text
main:
    la      t0, vector
    li      t1, 0
    li      t2, 5
    li      a0, 0

loop1:
    bge     t1, t2, end1

    lh      a1, 0(t0)
    add     a0, a0, a1

    addi    t0, t0, 2
    addi    t1, t1, 1
    beq     x0, x0, loop1

end1:   # a0 = 30
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 7.9. Traverse an Array of Bytes

For an array of bytes, the pointer must be incremented
by one byte.

In this example, the array contains unsigned values,
so we use the `lbu` instruction.

**Example:**

```asm
.data
    vector: .byte 10, 20, 30, 200, 250

.text
main:
    la      t0, vector
    li      t1, 0
    li      t2, 5
    li      a0, 0

loop1:
    bge     t1, t2, end1

    lbu     a1, 0(t0)
    add     a0, a0, a1

    addi    t0, t0, 1
    addi    t1, t1, 1
    beq     x0, x0, loop1

end1:   # a0 = 510
```

What would happen if we replaced `lbu` with `lb`?

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 8. Working with Matrices

A two-dimensional array (matrix) can be stored
in memory as a one-dimensional sequence of elements.

For example, a 3x4 matrix stored in row-major order:

```text
       Column
       0   1   2   3

Row 0  10  20  30  40
Row 1  50  60  70  80
Row 2  90 100 110 120
```

The elements are stored in memory row by row.

The address of an element can be calculated as:

`address = base_address + (row * columns + column) * element_size`

### 8.1. Access a Matrix Element

In this example, we are going to access the element
at row 1 and column 2 of a matrix with four columns.

**Example:**

```asm
.data
    matrix:
        .word 10, 20, 30, 40
        .word 50, 60, 70, 80
        .word 90, 100, 110, 120

.text
main:
    la      t0, matrix

    li      t1, 1        # row = 1
    li      t2, 2        # column = 2

    slli    t3, t1, 2    # row * 4 columns
    add     t3, t3, t2   # row * 4 + column
    slli    t3, t3, 2    # offset in bytes

    add     t4, t0, t3

    lw      a0, 0(t4)    # a0 = matrix[1][2] = 70
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 8.2. Traverse a Matrix Using Nested Loops

In this example, we are going to calculate the sum
of all the elements of a matrix using two nested
FOR-like loops.

**Example:**

```asm
.data
    matrix:
        .word 1, 2, 3, 4
        .word 5, 6, 7, 8
        .word 9, 10, 11, 12

.text
main:
    la      t0, matrix
    li      t1, 0        # row = 0
    li      t2, 3        # number of rows
    li      t4, 4        # number of columns
    li      a0, 0        # sum = 0

loop1:  # for (row = 0; row < 3; row++)
        bge     t1, t2, end1

        li      t3, 0    # column = 0

loop2:  # for (column = 0; column < 4; column++)
        bge     t3, t4, end2

        lw      a1, 0(t0)
        add     a0, a0, a1

        addi    t0, t0, 4
        addi    t3, t3, 1
        beq     x0, x0, loop2

end2:
        addi    t1, t1, 1
        beq     x0, x0, loop1

end1:   # a0 = 78
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 9. Working with Strings

A string can be represented as an array of bytes.

In C-style strings, a byte with value zero marks
the end of the string.

The `.asciz` directive defines a string and
automatically adds a null terminator.

For example:

```asm
.data
    msg: .asciz "Hello"
```

The following bytes are stored in memory:

| Offset | Character | Hexadecimal value |
| ---: | --- | --- |
| 0 | H | `0x48` |
| 1 | e | `0x65` |
| 2 | l | `0x6C` |
| 3 | l | `0x6C` |
| 4 | o | `0x6F` |
| 5 | Null | `0x00` |

### 9.1. Load Characters from a String

The `lbu` instruction can be used to load individual
bytes from a string.

**Example:**

```asm
.data
    msg: .asciz "Hello"

.text
main:
    la      t0, msg

    lbu     a0, 0(t0)    # a0 = 'H' = 0x48
    lbu     a1, 1(t0)    # a1 = 'e' = 0x65
    lbu     a2, 2(t0)    # a2 = 'l' = 0x6C
    lbu     a3, 3(t0)    # a3 = 'l' = 0x6C
    lbu     a4, 4(t0)    # a4 = 'o' = 0x6F
    lbu     a5, 5(t0)    # a5 = 0
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 9.2. Modify a Character in a String

The `sb` instruction can be used to modify individual
characters in a writable string stored in memory.

**Example:**

```asm
.data
    msg: .asciz "Hello"

.text
main:
    la      t0, msg

    li      a0, 0x68     # ASCII code for 'h'
    sb      a0, 0(t0)

    lbu     a1, 0(t0)    # a1 = 'h'

    # msg = "hello"
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 9.3. Calculate the Length of a String

In this example, we are going to calculate the length
of a null-terminated string.

We need to traverse the string until we find a byte
with value zero.

The null terminator is not included in the length.

**Example:**

```asm
.data
    msg: .asciz "Hello RISC-V"

.text
main:
    la      t0, msg
    li      a0, 0        # length = 0

loop1:  # while (*pointer != 0)
        lbu     t1, 0(t0)
        beq     t1, x0, end1

        # {
        addi    a0, a0, 1
        addi    t0, t0, 1
        beq     x0, x0, loop1
        # }

end1:   # a0 = 12
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 9.4. Copy a String

In this example, we are going to copy a null-terminated
string from one memory location to another.

Unlike an array with a known number of elements,
we do not need to know the length of the string
before starting the loop.

However, the destination buffer must have enough
space to store the string, including the null terminator.

**Example:**

```asm
.data
    source:      .asciz "Hello RISC-V"
    destination: .space 32

.text
main:
    la      t0, source
    la      t1, destination

loop1:
    lbu     a0, 0(t0)
    sb      a0, 0(t1)

    beq     a0, x0, end1

    addi    t0, t0, 1
    addi    t1, t1, 1
    beq     x0, x0, loop1

end1:
    # destination = "Hello RISC-V"
```

Notice that the null terminator is also copied
into the destination buffer.

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 10. Putting Everything Together

### 10.1. Find the Maximum Value in an Array

In this example, we are going to combine memory access
instructions, arithmetic instructions, a FOR-like loop
and an IF-THEN statement.

The objective is to find the maximum signed integer
value in a non-empty array.

**Example:**

```asm
.data
    vector: .word 10, -20, 50, 30, 40
    result: .word 0

.text
main:
    la      t0, vector
    li      t1, 1
    li      t2, 5

    lw      a0, 0(t0)    # max = vector[0]
    addi    t0, t0, 4

loop1:  # for (i = 1; i < 5; i++)
        bge     t1, t2, end1

        lw      a1, 0(t0)

if_1:   # if (max < vector[i])
        bge     a0, a1, end_if1

then_1: # {
        #     max = vector[i];
        mv      a0, a1
        # }

end_if1:
        addi    t0, t0, 4
        addi    t1, t1, 1
        beq     x0, x0, loop1

end1:
    la      t0, result
    sw      a0, 0(t0)    # result = 50
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 10.2. Count Positive and Negative Values

In this example, we are going to count the number
of positive, negative and zero values in an array.

**Example:**

```asm
.data
    vector:   .word 10, -20, 0, 30, -40, 0
    positive: .word 0
    negative: .word 0
    zeros:    .word 0

.text
main:
    la      t0, vector
    li      t1, 0
    li      t2, 6

    li      a0, 0        # positive = 0
    li      a1, 0        # negative = 0
    li      a2, 0        # zeros = 0

loop1:
    bge     t1, t2, end1

    lw      a3, 0(t0)

if_1:   # if (vector[i] > 0)
        bge     x0, a3, else_1
        addi    a0, a0, 1
        beq     x0, x0, end_if1

else_1: # else if (vector[i] < 0)
        bge     a3, x0, else_2
        addi    a1, a1, 1
        beq     x0, x0, end_if1

else_2: # else
        addi    a2, a2, 1

end_if1:
    addi    t0, t0, 4
    addi    t1, t1, 1
    beq     x0, x0, loop1

end1:
    la      t0, positive
    sw      a0, 0(t0)    # positive = 2

    la      t0, negative
    sw      a1, 0(t0)    # negative = 2

    la      t0, zeros
    sw      a2, 0(t0)    # zeros = 2
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)

### 10.3. Add Two Arrays

In this example, we are going to add the corresponding
elements of two arrays and store the results in a
third array.

The operation is:

`c[i] = a[i] + b[i]`

**Example:**

```asm
.data
    a: .word 10, 20, 30, 40
    b: .word 1, 2, 3, 4
    c: .space 16

.text
main:
    la      t0, a
    la      t1, b
    la      t2, c

    li      t3, 0
    li      t4, 4

loop1:  # for (i = 0; i < 4; i++)
        bge     t3, t4, end1

        # {
        #     c[i] = a[i] + b[i];

        lw      a0, 0(t0)
        lw      a1, 0(t1)

        add     a2, a0, a1

        sw      a2, 0(t2)

        addi    t0, t0, 4
        addi    t1, t1, 4
        addi    t2, t2, 4

        addi    t3, t3, 1
        beq     x0, x0, loop1
        # }

end1:
    la      t0, c

    lw      a0, 0(t0)    # a0 = 11
    lw      a1, 4(t0)    # a1 = 22
    lw      a2, 8(t0)    # a2 = 33
    lw      a3, 12(t0)   # a3 = 44
```

[https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA](https://wepsim.github.io/wepsim/ws_dist/?mode=ep&asm=xxxxx&cache=NoXSA)


## 11. Common Programming Errors

### 11.1. Confusing an Address with a Value

The `la` pseudoinstruction loads a memory address,
whereas `lw` loads a value stored in memory.

```asm
.data
    num1: .word 10

.text
main:
    la      a0, num1     # a0 = address of num1
    lw      a1, 0(a0)    # a1 = value of num1 = 10
```

### 11.2. Using Incorrect Array Offsets

Memory offsets are expressed in bytes, not in
array elements.

For an array of words:

```asm
    lw      a0, 0(t0)    # vector[0]
    lw      a1, 4(t0)    # vector[1]
    lw      a2, 8(t0)    # vector[2]
```

Using an offset of one instead of four does not
access the next word.

### 11.3. Using an Incorrect Load Instruction

The instructions `lb` and `lbu` load the same
byte from memory, but they produce different
results when the most significant bit is one.

The same applies to `lh` and `lhu`.

Select the appropriate instruction depending
on whether the data is signed or unsigned.

### 11.4. Losing Data When Storing Bytes or Halfwords

The `sb` and `sh` instructions store only the
lowest bits of a CPU register.

For example, if a register contains `0x12345678`:

* `sb` stores `0x78`.
* `sh` stores `0x5678`.
* `sw` stores `0x12345678`.

The remaining bits are not stored.

### 11.5. Accessing Memory Outside an Array

RISC-V load and store instructions do not automatically
check whether an array index is valid.

For an array of five elements, the valid indices
are 0, 1, 2, 3 and 4.

Accessing element 5 may access another variable,
an invalid memory address or an unexpected value.

The programmer is responsible for checking
array boundaries.

### 11.6. Using Misaligned Memory Addresses

A word should normally be accessed using a memory
address that is a multiple of four.

A halfword should normally be accessed using a
memory address that is a multiple of two.

Misaligned accesses may cause exceptions or
performance penalties, depending on the execution
environment.

### 11.7. Forgetting to Store a Modified Value

Modifying a CPU register does not automatically
modify the original variable stored in memory.

```asm
.data
    counter: .word 10

.text
main:
    la      t0, counter
    lw      a0, 0(t0)

    addi    a0, a0, 1    # a0 = 11

    # counter is still 10

    sw      a0, 0(t0)    # counter = 11
```


## 12. Summary of Basic Memory Access Instructions

### 12.1. Load Instructions

| Instruction | Memory size | Extension in RV32I |
| --- | ---: | --- |
| `lb` | 8 bits | Sign extension |
| `lbu` | 8 bits | Zero extension |
| `lh` | 16 bits | Sign extension |
| `lhu` | 16 bits | Zero extension |
| `lw` | 32 bits | Not required |

### 12.2. Store Instructions

| Instruction | Memory size | Bits stored |
| --- | ---: | --- |
| `sb` | 8 bits | Lowest 8 bits |
| `sh` | 16 bits | Lowest 16 bits |
| `sw` | 32 bits | All 32 bits |

### 12.3. Address Calculation

| Instruction | Description |
| --- | --- |
| `la` | Load a memory address (pseudo) |
| `li` | Load an immediate value (pseudo) |
| `add` | Add two register values |
| `addi` | Add an immediate value to a register |
| `slli` | Multiply by a power of two using a left shift |

### 12.4. Array Element Sizes

| Element type | Size (bytes) | Address calculation |
| --- | ---: | --- |
| Byte | 1 | `base + index` |
| Halfword | 2 | `base + index * 2` |
| Word | 4 | `base + index * 4` |

### 12.5. Memory Access Syntax

```asm
    # Load instructions

    lb      rd, offset(rs1)
    lbu     rd, offset(rs1)
    lh      rd, offset(rs1)
    lhu     rd, offset(rs1)
    lw      rd, offset(rs1)

    # Store instructions

    sb      rs2, offset(rs1)
    sh      rs2, offset(rs1)
    sw      rs2, offset(rs1)
```

In all these instructions:

`effective_address = rs1 + sign_extend(offset)`

The immediate offset is a signed 12-bit value,
ranging from -2048 to 2047 bytes.


## 13. References

* [WepSIM](https://wepsim.github.io/wepsim/)
* [RISC-V RV32I Base Integer Instruction Set](https://docs.riscv.org/reference/isa/unpriv/rv32.html)

