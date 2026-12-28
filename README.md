# ExHentaiReader  
## 插件版(正式版)  
基于浏览器的exHentai阅读器，通过js重构页面，无需下载应用。可以搭配Alook浏览器实现脚本自动执行。主要为了解决iOS用户随时兴起掏出来想来一发但是发现app过期需要重签的问题，
###
* [0 更新](#0-更新)  
* [1 使用效果](#1-使用效果)  
* [2 安装方法](#2-安装方法)  
* [3 使用方法](#3-使用方法)  
* [4 说明](#4-说明)
* [5 更新计划](#5-更新计划)
* [6 已知问题](#6-已知问题)  


### 标签翻译

启用翻译后，阅读器从 [EhTagTranslation/Database](https://github.com/EhTagTranslation/Database/tree/release) 下载中文标签，仅在浏览器本地缓存标签名称和版本信息。数据由 EhTagTranslation 贡献者提供，遵循 [CC BY-NC-SA 3.0 中国大陆](https://github.com/EhTagTranslation/Database/blob/master/LICENSE.md) 许可。

首次使用时下载完整文本库，之后每隔 24 小时在下次使用时检查版本，仅在版本变化时重新下载。更新失败时保留缓存，没有译名时显示原文。自托管时请将 `tag-translations.js` 与阅读器脚本放在同一目录。

### 0 更新  
1、更新了[V2 Beta版](describe/README.md)，添加懒加载功能，可视化配置，UI优化等功能。尝鲜可以用如下代码替换旧版代码：

**手机版（Reader_V2）** 轻点图片打开菜单。图片默认适应屏幕宽度，双指放大后可左右移动。

```javascript
javascript:(function(){var s=document.createElement("script");s.id="exReader";s.src="https://xiwmx.github.io/ExHentaiReader/Reader_V2.min.js";document.body.appendChild(s);}())
```

**电脑版（Reader_V2_PC）** 在画廊列表页运行书签即可双列浏览，窗口宽度不超过 760px 时显示单列。画廊链接默认在新标签页打开，可在阅读器设置中关闭。单击图片或按 `M` 可打开或收起菜单，按 `Esc` 可关闭菜单、设置或评论。选择 **Scroll** 可单列连续阅读，选择 **Book** 可每行并排显示两张图片，向下滚动继续阅读。**Book** 模式下可选择 **Right to left**（默认从右到左）或 **Left to right**（从左到右），阅读方向会自动保存。勾选 **Snap to center** 可在滚动停止后自动将当前图片或双页居中。此选项默认关闭，开启后会自动保存。图片默认按窗口高度的 90% 显示（**90% height**），宽图会缩小以适应列宽。可在布局旁的下拉菜单中按窗口高度的 50% 至 200% 调整图片大小，或选择 **Fit width** 铺满列宽。电脑版单独保存布局和设置。

```javascript
javascript:(function(){var s=document.createElement("script");s.id="exReader";s.src="https://xiwmx.github.io/ExHentaiReader/Reader_V2_PC.min.js";document.body.appendChild(s);}())
```

### 1 使用效果
**使用前：**  
<img align=center src='https://raw.githubusercontent.com/manakanemu/ExHentaiReader/master/describe/1.jpg' width='220px' height='480px'>  
**使用后：**  

|移动端布局优化|图片铺满|下滑功能栏|标签翻译|
|-------|---------|--------|------------|
|<img src='https://raw.githubusercontent.com/manakanemu/ExHentaiReader/master/describe/2.jpg' width='220px'>|<img src='https://raw.githubusercontent.com/manakanemu/ExHentaiReader/master/describe/3.jpg' width='220px'>|<img src='https://raw.githubusercontent.com/manakanemu/ExHentaiReader/master/describe/4.jpg' width='220px'>|<img src='https://raw.githubusercontent.com/manakanemu/ExHentaiReader/master/describe/5.jpg' width='220px'>|


### 2 安装方法  
手机浏览器随便打开一个网页，添加书签，然后用下面**代码生成器**中生成的代码替换掉书签的地址

[代码生成器(点这里)](https://manakanemu.github.io/ExHentaiReader/)  
  
### 3 使用方法
* 打开本子页面，点击书签即可运行。  
* 运行脚本后，页面上方会浮动显示加载热力条，绿色部分为加载完成部分，红色部分为加载未完成部分。消失或全部变绿表示图片全部加载完成。
* 下滑出现功能栏，功能栏从上到下分别为“滚动到最上方”、“滚动到最下方”、“恢复之前的观看位置”、“图片换源”、“原汁原味”
* 页面刷新或退出会自动记录观看位置，下次观看可使用“恢复之前的观看位置”恢复
* 如果图片长时间未全部加载完成，可以点击工具栏第四个“图片换源”更换图片来源
* **更优雅简便的使用方法，可以参见[此issue](https://github.com/manakanemu/ExHentaiReader/issues/2)**



### 4 说明
* 如果有任何意见、建议或其他想说的，请直接发issue。  
* 由于本人学习研究方向和web以及移动端app并不相关，缺乏相关UI设计经验，如果知道任何优秀的ios前端漫画案例，也可以发到issue里，感谢。
* 另：如果你曾经使用熊猫书签，但现在会出问题，无法登陆，可以试试[极简熊猫书签](https://manakanemu.github.io/ExHentaiReader/expanda/) 。极简书签只保留了登陆功能，并针对目前的exhentai逻辑进行改进，但极简书签并不保证持续更新。

### 5 更新计划
新版正在重构，添加懒加载、本地修改设置等功能。优化UI，向原生App对齐。
### 6 已知问题
*  iPad等类5:4屏幕的显示错位问题

