---
icon: fontawesome/solid/location-arrow
---

# Libraries


### Compile to a binary segment

Example of how to compile to binary segment:
```bash
./wepsim.sh -a show-binary \
            -m ep \
            -f ./repo/microcode/mips/ep_sig1_base.mc \
            -s ./repo/assembly/mips/s1e1.asm
```
Output:
```bash

.binary
main:
0x00008000      0x08400002
0x00008004      0x08600001
0x00008008      0x00a21809
0x0000800c      0x08400002
0x00008010      0x08600001
...
```


