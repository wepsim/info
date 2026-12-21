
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

* There are three Place policy:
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

