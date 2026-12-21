---
icon: fontawesome/solid/person-digging
---

# Cache Memory in WepSIM

!!! warning
    Cache Memory support in WepSIM is in beta state


## Configuration of the Cache Memory

* From the detail dropdown, please click over the '[CM] Configuration':
  ![cache:configuration_1](/web/ws_cachecfg_1.png)

* Then, click on the "Add new" button:
  ![cache:configuration_2](/web/ws_cachecfg_2.png)

* Next, select the desired configuration:
  <html>
  <table>
  <tr>
  <td width="50%">
  <a class="glightbox" data-type="image" href="/web/ws_cachecfg_3.png"><img alt="cache:configuration_3" src="/web/ws_cachecfg_3.png"></a>
  </td>
  <td width="50%">
  <li> (1) Index:<br>Number of bits to indentify all lines in cache.</li>
  <li> (2) Offset:<br>Number of bits to identify one byte within the cache line.</li>
  <li> (3) Placement policy:<br>direct-mapped, fully associative, or set associative </li>
  <li> (4) Replace policy:<br>FIFO (default) or LFU </li>
  <li> (5) Split/unify cache </li>
  <li> (6) Next cache level </li>
  </td>
  </tr>
  </table>
  </html>

* There are three *placement policies*:
  <html>
  <table>
  <tr align="">
  <td width="33%" align="center">Direct-mapped</td>
  <td width="33%" align="center">Fully associative</td>
  <td width="33%" align="center">Set-associative</td>
  </tr>
  <tr>
  <td width="33%">
  <a class="glightbox" data-type="image" href="/web/ws_cachecfg_4a.png"><img alt="cache:configuration_4a" src="/web/ws_cachecfg_4a.png"></a>
  </td>
  <td width="33%">
  <a class="glightbox" data-type="image" href="/web/ws_cachecfg_4b.png"><img alt="cache:configuration_4b" src="/web/ws_cachecfg_4b.png"></a>
  </td>
  <td width="33%">
  <a class="glightbox" data-type="image" href="/web/ws_cachecfg_4c.png"><img alt="cache:configuration_4c" src="/web/ws_cachecfg_4c.png"></a>
  </td>
  </tr>
  </table>
  </html>


## Cache Memory monitoring

+ From the detail dropdown, please click over the '[CM] Memory':
  ![cache:view1](/web/ws_cachecfg_5.png)
+ As the program runs, you can see the effect of the CPU's memory accesses in the cache details panel with the selected cache settings:
  <html>
  <table>
  <tr>
  <td width="50%">
  <a class="glightbox" data-type="image" href="/web/ws_cachecfg_6.png"><img alt="cache:view_1" src="/web/ws_cachecfg_6.png"></a>
  </td>
  <td width="50%">
  <li> # access = # hits + # misses</li>
  <ul>
  <li> # access: number of access to main memory intercepted by cache memory</li>
  <li> # hits: number of cache hits </li>
  <li> # misses: number of cache misses </li>
  </ul>
  <li> 1 = hit-ratio + miss-ratio</li>
  <ul>
  <li> hit-ratio: share of memory requests fulfilled directly from cache memory</li>
  <li> miss-ratio: share of memory requests NOT fulfilled directly from cache memory</li>
  </ul>
  <li> Last access: read/write + address + hit/miss </li>
  </td>
  </tr>
  </table>
  </html>


## Example to compare D.M., F.A., and S.A.

* Given the following assembly program:
  ```bash
  .data
           w1: .word 1, 2, 3, 4, 5, 6, 7, 8
           w2: .word 8, 7, 6, 5, 4, 3, 2, 1

  .text
  main:
         li  x3  1
         li  x4  4
         li  x7  0

         # loop initialization
         li  x1  0
         li  x2  5

         # loop header
  loop1: beq x1 x2 end1

         # loop body
         la  x5  w1
         mul x6 x1 x4
         add x6 x6 x5
         lw  x6 0(x6)
         add x7 x7 x6

         la  x5  w2
         mul x6 x1 x4
         add x6 x6 x5
         lw  x6 0(x6)
         add x7 x7 x6

         # loop next...
         add x1 x1 x3
         beq x0 x0 loop1

         # loop end
   end1: jr ra
  ```

* Links to compare the three *placement policies*:
  <html>
  <table border="1">
  <tr>
  <td width="33%" align="center">
  <a class="" href="https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&simulator=assembly:cache&notify=false&example=4&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0AJgEMsE4ODnyF4UgEYC4WqS4AnMeGUAacACZDAZkMAWQwFZDANkMB2QwA5ZixaSNqN23S6d7G0szQxM9EVosaAAPLGBqCUoAOwJ3D3AAG0o5GNM5ZXSPbNyLOQsixRLwGMc5AAYRDLkQLK4uWHAUpkoJbIAvKW5kyoVqmOUG0flxozlrJubWzPbOjGgJMWgtdxWO1XA2aABHGsmYuehksULplraOw64xAE87rIlc6zkVd+oWTI1OxnGoVZrgTa6GLA6E1BbgzKkXLA+poaFCcGQmp1WpAxYZTKfOE-Ix-AFAkExMHNLGwunw5qI5HgVHo960nE4uz4jzLVbgZKxLC0EXssRQ87nUzvI6nGL1GoKvawW7gvmPK5idKag4AKy04C0MhEQA&cache=NobwRAxgZg5mBc4B2BDAtgUweAbigNgK5bwAMAvgDRg4CWKA+gM60BeJuBxCATFWAHsoUZmw40uJAMz8mGAC6j22CURJ9qOAA5Ml4vGoQBWfvJQw9Kg93g8AHPzQomAawZm4iVTYAsPAJw+-gBsAOz2FNROrswKVpIIkWDRbkJQ8YbwAIwm1ABOGFr4KBAYDFoC+Bk2YFC0UAJgsoTlldUkYExFtIoAJk3U+Bg4GFVe1iRZ-EgYAB6KECUAFvoJ8AC0U+TkALpAA"><b>Direct-mapped</b></a>
  </td>
  <td width="33%" align="center">
  <a class="" href="https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&simulator=assembly:cache&notify=false&example=4&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0AJgEMsE4ODnyF4UgEYC4WqS4AnMeGUAacACZDAZkMAWQwFZDANkMB2QwA5ZixaSNqN23S6d7G0szQxM9EVosaAAPLGBqCUoAOwJ3D3AAG0o5GNM5ZXSPbNyLOQsixRLwGMc5AAYRDLkQLK4uWHAUpkoJbIAvKW5kyoVqmOUG0flxozlrJubWzPbOjGgJMWgtdxWO1XA2aABHGsmYuehksULplraOw64xAE87rIlc6zkVd+oWTI1OxnGoVZrgTa6GLA6E1BbgzKkXLA+poaFCcGQmp1WpAxYZTKfOE-Ix-AFAkExMHNLGwunw5qI5HgVHo960nE4uz4jzLVbgZKxLC0EXssRQ87nUzvI6nGL1GoKvawW7gvmPK5idKag4AKy04C0MhEQA&cache=NobwRAxgZg5mBc4B2BDAtgUweAbigNgK5bwAMAvgDRg4CWKA+gM60BeJuBxCATFWAHsoUZmw40uJAMz8mGAC6j22CURIVqOAA5Ml4vGoQBWfvJQw9Kg93g8AHPzQomAawZm4iVTYAsPAJw+-gBsAOz2GmBOrswKVpIIkdFuQlDxhvAAjCbUAE4YWvgoEBgMWgL46TZgULRQAmCyhGUVVSRgTIW0igAmjdT4GDgYlV7WJJn8SBgAHooQxQAW+gnwALST5OQAukA"><b>Fully associative</b></a>
  </td>
  <td width="33%" align="center">
  <a class="" href="https://wepsim.github.io/wepsim/ws_dist/?mode=ep&examples_set=RISCV&simulator=assembly:cache&notify=false&example=4&mode=ep&asm=FAYlAIHUFMAcGUCSBZcAKAFgFy7AzgFwD0RA7nHgJYC2AdAOaVYYCuARrZQPZkU1EBKUMGC0AJgEMsE4ODnyF4UgEYC4WqS4AnMeGUAacACZDAZkMAWQwFZDANkMB2QwA5ZixaSNqN23S6d7G0szQxM9EVosaAAPLGBqCUoAOwJ3D3AAG0o5GNM5ZXSPbNyLOQsixRLwGMc5AAYRDLkQLK4uWHAUpkoJbIAvKW5kyoVqmOUG0flxozlrJubWzPbOjGgJMWgtdxWO1XA2aABHGsmYuehksULplraOw64xAE87rIlc6zkVd+oWTI1OxnGoVZrgTa6GLA6E1BbgzKkXLA+poaFCcGQmp1WpAxYZTKfOE-Ix-AFAkExMHNLGwunw5qI5HgVHo960nE4uz4jzLVbgZKxLC0EXssRQ87nUzvI6nGL1GoKvawW7gvmPK5idKag4AKy04C0MhEQA&cache=NobwRAxgZg5mBc4B2BDAtgUweAbigNgK5bwAMAvgDRg4CWKA+gM60BeJuBxCATFWAHsoUZmw40uJAMz8mGAC6j22CURIBGfjgAOTJeLxqEAVn7yUMfSsPd4PABz80KJgGsG5uIlW2ALDwBOXwCANgB2BwpqZzdmBWtJBCiwGPchKASjeHVTagAnDG18FAgMBm0BfEzbMChaKAEwWUJyyuqSMCYi2kUAEybqfAwcDCrvGw1+JAwAD0UIEoALA0T4AFpNcnIAXSA"><b>Set associative</b></a>
  </td>
  </tr>
  <tr>
  <td width="33%" align="left">
      <li>Index: 2
      <li>Offset: 3
      <li><b>Direct-Mapping</b>
      <li>Replace policy: FIFO
      <li>Split/Unify: Split (data)
      <li>Next cache: None
  </td>
  <td width="33%" align="left">
      <li>Index: 2
      <li>Offset: 3
      <li><b>Fully-associative</b>
      <li>Replace policy: FIFO
      <li>Split/Unify: Split (data)
      <li>Next cache: None
  </td>
  <td width="33%" align="left">
      <li>Index: 2
      <li>Offset: 3
      <li><b>Set-associative (1 bit)</b>
      <li>Replace policy: FIFO
      <li>Split/Unify: Split (data)
      <li>Next cache: None
  </td>
  </tr>
  </table>
  </html>

