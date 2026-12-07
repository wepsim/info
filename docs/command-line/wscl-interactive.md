---
icon: fontawesome/solid/person-running
---

# Interactive mode

!!! warning
    The interactive mode is in beta.


There is an interactive mode:
```bash
./wepsim.sh -a interactive --checkpoint ./repo/checkpoint/tutorial_1.txt
```
Output:
```bash

WepSIM-cl
> WepSIM simulator interface for command line.

Interactive mode enabled.

? ws> 
```


The interactive mode includes a help command:
```bash
? ws>  help
```
Output:
```bash
help answer begins.
Available commands:
 * help:          this command.
 * exit:          exit from command line.

 * reset:         reset processor.
 * run:           run all the instructions.
 * next:          execute instruction at assembly level.
 * step:          execute instruction at microinstruction level.

 * dump:          show the current state.
 * list  <lines>: show <lines> lines of source code.

 * break  <addr>: breakpoint at given hexadecimal address.
 * mbreak <addr>: breakpoint at given hex. address at microinst. level.

help answer ends.
? ws>  (help)
```


To end the interactive mode, the "exit" options return to the bash shell:
```bash
? ws>  exit
```
Output:
```bash
exit answer begins.
bYe!
exit answer ends.
$ 
```


### To show the current state

Dump the current state:
```bash
? ws> dump
```
Output:
```bash
dump answer begins.
register R29 = 0x100000; register PC = 0x8000; memory 0x0 = 0x124; memory 0x4 = 0x12c; memory 0x8 = 0x134; memory 0xc = 0x3a544e49; memory 0x10 = 0xa3020; memory 0x14 = 0x3a455046; memory 0x18 = 0x302f2a20; memory 0x1c = 0xa; memory 0x100 = 0x8000000; memory 0x104 = 0x8200001; memory 0x108 = 0x37400005; memory 0x10c = 0x977a0000; memory 0x110 = 0x37600003; memory 0x114 = 0x2f601000; memory 0x118 = 0x35a0809; memory 0x11c = 0x3000fffb; memory 0x120 = 0xf8000000; memory 0x124 = 0xf40000c; memory 0x128 = 0x3000fff5; memory 0x12c = 0xf400014; memory 0x130 = 0x3000fff3; memory 0x134 = 0x7440000; memory 0x138 = 0xb600004; memory 0x13c = 0x345bfff0; memory 0x140 = 0xf8000000; memory 0x1000 = 0x6c6c6568; memory 0x1004 = 0x6f77206f; memory 0x1008 = 0x2e646c72; memory 0x100c = 0xa2e2e; memory 0x8000 = 0xc801000; memory 0x8004 = 0x8400004; memory 0x8008 = 0xb8000000; memory 0x800c = 0x9000000; memory 0x8010 = 0x9200000; memory 0x8014 = 0x129400c; memory 0x8018 = 0x9000000; memory 0x801c = 0x2d001104; memory 0x8020 = 0x9000384; memory 0x8024 = 0x2d001108; memory 0x8028 = 0x9000000; memory 0x802c = 0x9200001; memory 0x8030 = 0x9400050; memory 0x8034 = 0x350a0002; memory 0x8038 = 0x1084809; memory 0x803c = 0x3000fffd; memory 0x8040 = 0x9000000; memory 0x8044 = 0x2d001104; memory 0x8048 = 0x2d001108; memory 0x804c = 0x57e00000;
dump answer ends.
? ws>  
```


### To show the current assembly program

List the current assembly program:
```bash
? ws>  list
```
Output:
```bash
list answer begins.
pc,             instruction,
pc = 0x8000,    la $a0 helloworld,
pc = 0x8004,    li $v0 4,
pc = 0x8008,    syscall,
pc = 0x800c,    li $t0 0,
pc = 0x8010,    li $t1 0,
pc = 0x8014,    div $t1 $t1 $t0,
pc = 0x8018,    li $t0 0,
pc = 0x801c,    out $t0 0x1104,
pc = 0x8020,    li $t0 900,
pc = 0x8024,    out $t0 0x1108,
list answer ends.
? ws>  
```


### To set a breakpoint

Set a breakpoint:
```bash
? ws>  break 0x8014
```
Output:
```bash
break answer begins.
break on 0x8014 true
active breaks at: 0x8014
break answer ends.
? ws>  
```


### To list all active breakpoints

List the active breakpoints:
```bash
? ws>  break 
```
Output:
```bash
break answer begins.
active breaks at: 0x8014
break answer ends.
? ws>  
```


### To run instruction by instruction

Run step by step:
```bash
? ws>  next 
```
Output:
```bash
next answer begins.
pc,             instruction,                    changes_from_zero_or_current_value
pc = 0x8008,    syscall,                        register R2 = 0x4; register R4 = 0x1000; register PC = 0x8008
next answer ends.
? ws>  
```


### To run microinstruction by microinstruction

And run microstep by microstep:
```bash
? ws>  step 
```
Output:
```bash
micropc,                microcode,                              changes_from_zero_or_current_value
micropc = 0x0,          A0=0 B=0 C MADDR=101,                   register R29 = 0x100000; register PC = 0x8000; memory 0x0 = 0x124; memory 0x4 = 0x12c; memory 0x8 = 0x134; memory 0xc = 0x3a544e49; memory 0x10 = 0xa3020; memory 0x14 = 0x3a455046; memory 0x18 = 0x302f2a20; memory 0x1c = 0xa; memory 0x100 = 0x8000000; memory 0x104 = 0x8200001; memory 0x108 = 0x37400005; memory 0x10c = 0x977a0000; memory 0x110 = 0x37600003; memory 0x114 = 0x2f601000; memory 0x118 = 0x35a0809; memory 0x11c = 0x3000fffb; memory 0x120 = 0xf8000000; memory 0x124 = 0xf40000c; memory 0x128 = 0x3000fff5; memory 0x12c = 0xf400014; memory 0x130 = 0x3000fff3; memory 0x134 = 0x7440000; memory 0x138 = 0xb600004; memory 0x13c = 0x345bfff0; memory 0x140 = 0xf8000000; memory 0x1000 = 0x6c6c6568; memory 0x1004 = 0x6f77206f; memory 0x1008 = 0x2e646c72; memory 0x100c = 0xa2e2e; memory 0x8000 = 0xc801000; memory 0x8004 = 0x8400004; memory 0x8008 = 0xb8000000; memory 0x800c = 0x9000000; memory 0x8010 = 0x9200000; memory 0x8014 = 0x129400c; memory 0x8018 = 0x9000000; memory 0x801c = 0x2d001104; memory 0x8020 = 0x9000384; memory 0x8024 = 0x2d001108; memory 0x8028 = 0x9000000; memory 0x802c = 0x9200001; memory 0x8030 = 0x9400050; memory 0x8034 = 0x350a0002; memory 0x8038 = 0x1084809; memory 0x803c = 0x3000fffd; memory 0x8040 = 0x9000000; memory 0x8044 = 0x2d001104; memory 0x8048 = 0x2d001108; memory 0x804c = 0x57e00000;
micropc = 0x1,          T2 C0,
micropc = 0x2,          TA R BW=11 M1 C1,
micropc = 0x3,          M2 C2 T1 C3,                            register PC = 0x8004
micropc = 0x4,          A0 B=0 C=0,
micropc = 0xb8,         SE=0 OFFSET=0 SIZE=10000 T3 LC MR=0 SELC=10101 A0 B C=0,register R4 = 0x1000; register R29 = 0x100000
pc,             instruction,                    changes_from_zero_or_current_value
pc = 0x8004,    li $v0 4,               register R4 = 0x1000; register R29 = 0x100000
step answer ends.
? ws>  
```


