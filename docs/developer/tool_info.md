
# WepSIM Docs


The [WepSIM info repo](https://github.com/wepsim/info/) provides a basic tool to navigate into the WepSIM project documentation.


## 1. Initial steps

1. First, you need to **download the wepsim-info project**:
   ```bash
    git clone https://github.com/wepsim/info.git
    mv info wepsim-info
    cd wepsim-info
   ```
2. Next, install **zensical**:
    * Using pipx:
      ```bash
      sudo apt update
      sudo apt install pipx
      pipx ensurepath
      bash
      pipx install zensical
      ```
    * Using pip-install:
      ```bash
      pip3 install zensical --break-system-packages
      ```

## 2. Working with documentation

1. First, build the zensical documentation:
   ```bash
   zensical build
   ```

2. Next, start a web server for the documentation (default to localhost:8000):
   ```bash
   zensical serve
   ```

