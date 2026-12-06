---
icon: fontawesome/solid/diagram-project
---

# Typical workflow to modify an existing example or build your own experiment

1. First, we need to load WepSIM in your web browser. Then you should go to the microcode editor workspace:
   ![screen:firmware1](https://raw.githubusercontent.com/wepsim/wepsim/master/images/simulator/firmware001.jpg)
2. You can load an existing microcode or edit a new one. You have to microcompile the microcode to load the binary into the CPU's control memory:
   ![screen:firmware2](https://raw.githubusercontent.com/wepsim/wepsim/master/images/simulator/firmware002.jpg)
3. Next, you could go to the assembly editor workspace. In the editor workspace you can load an existing assembly code or edit a new one:
   ![screen:firmware3](https://raw.githubusercontent.com/wepsim/wepsim/master/images/simulator/assembly002b.jpg)
4. The instructions set defined in the previous microcode is used to create your assembly code. You have to compile the assembly code to load the binary into the main memory:
   ![screen:assembly1](https://raw.githubusercontent.com/wepsim/wepsim/master/images/simulator/assembly003.jpg)
5. Finally, go back to the simulator workspace, and you can execute step by step and analyze the state of the components.
   It is possible to work at assembly level or at microcode level:
   ![screen:simulation cpu](https://raw.githubusercontent.com/wepsim/wepsim/master/images/welcome/simulation_xinstruction.gif)

