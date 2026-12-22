---
icon: fontawesome/solid/flask
---

# Comparing Direct-Mapping, Fully-Associative, and Set Associative

!!! warning
    Cache Memory support in WepSIM is in beta state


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

