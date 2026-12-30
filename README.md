# 印相 Windows · 下载与使用说明

[产品说明与图文教程](https://layprogrammer.github.io/YinXiang-Downloads/)　·　[最新发布](https://github.com/LayProgrammer/YinXiang-Downloads/releases/latest)　·　[所有版本](https://github.com/LayProgrammer/YinXiang-Downloads/releases)

## 印相 Windows 1.7.11 升级版

[百度网盘（提取码 a19r）](https://pan.baidu.com/s/1RGaooUM5h4tVX7NmOALJ9w?pwd=a19r)　·　[GitHub 一键安装版](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v1.7.11-update/YinXiang-1.7.11-Windows-x64-Setup.exe)　·　[下载免安装版](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v1.7.11-update/YinXiang-1.7.11-Windows-x64-Portable.zip)　·　[校验值](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v1.7.11-update/SHA256SUMS.txt)

百度网盘中请进入 **印相 Windows 1.7.11 升级版（百度网盘）**，选择以 Setup.exe 结尾的安装程序。升级前关闭印相，已激活用户无需重复购买。

升级版 EXE 共 123,277,608 字节，SHA-256 为 `fe16aed03443c57054cc171bf3dd3364deafa960417e2ace6dd32bedd4f179ca`。请核对校验值，避免混用同名历史文件。

### 本次更新

- **多处修补**。每张静图最多添加四处互不重叠的小字选区，识别出通用外框时可同时裁框。
- **焦点底栏**。打开「添加水印 → 焦点 → 水印属性 → 文字 → 底栏版式」，可选拾色、胶卷、留白、光谱、邮迹、时标。
- **动态照片**。动画水印新增柔和起落与惯性减速两种节奏。
- **批量处理**。支持集中核对相似水印、存为模板、仅重试失败项。修补可选极速、智能或本地 AI 精修。

### 操作与兼容性

通用外框识别无需选择相机品牌。支持常见的纯色底栏、四周相框、上下分区与部分虚化外框。请先预览，漏检时选「框选保留画面」，需要微调时选「调整外框裁切」。批量套用选区前请核对边界位置。

修复了部分动态照片封面修补后仍残留白色文字的问题。请使用原片重新处理。去印只修改封面，原视频中已有的字样会保留。

在缩略图上点 ×，或按 Delete 移出当前照片。右键可移出指定照片或当前列表中勾选的照片。按 Ctrl + Z 可撤销最近 10 次移出。项目中移出会更新本机副本。原片和已导出的文件都会保留。离开工作台、清空列表、存为项目或关闭窗口后，撤销记录会清除。

画内去印主要适用于小面积文字水印，实际效果因背景复杂度和水印样式而异。AI 修补结果仅供参考。请仅处理本人或已获授权的照片。

选择「整段动图」后，可选固定或动画水印。部分 10 位 HDR 动态照片也支持整段加印。整段加印会重新编码为 H.264 SDR，颜色、亮度和细节可能变化。选择「仅封面」可保留原视频和声音。

普通照片不限品牌，支持 JPG、PNG 和静态 WebP。动态照片可导入部分 LIVP、内嵌 MP4 的动态 JPG，或同时选择同名 JPG / HEIC 与 MOV / MP4。HEIC 需要 Windows 解码扩展，无法读取时请改用同名 JPG。RAW 请先转换。动态照片统一导出为 LIVP 或静态 JPG，手机相册能否识别取决于设备。升级前请先关闭印相。

Windows 10 2004 或更高版本、Windows 11 x64。普通用户只需下载安装 EXE。安装程序会自动检查并补齐 Visual C++ 与 WebView2，首次安装可能需要联网，并出现一次 Windows 管理员确认。免安装版仅作高级备用，请完整解压。未做商业代码签名，请核对来源和校验值。

支持六款原创水印、动画水印、批量识别与本地 AI 修补。购买前可免费成功导出 20 张，单批最多 5 张。付费测试版首发价 19.90 元，计划正式价 29.90 元，一次买断，无订阅、无自动续费。点击左上角试用余量或「已激活」，可查看作者微信和 QQ，咨询购买、授权或换机。数字激活码一经签发，原则上不支持无理由退款，法定退款情形除外。仅处理有权使用的照片，请保留原片。

本软件通过可替换插件使用 [FFmpeg](https://ffmpeg.org/)，适用 [GNU LGPL 2.1](https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html) 或后续版本。允许依法修改、替换库并进行调试所必要的逆向工程。

[视频插件对应源码及构建脚本](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v1.7.11-update/YinXiang-1.7.11-FFmpeg-sources.zip)　·　[第三方许可](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v1.7.11-update/YinXiang-1.7.11-Notices.zip)　·　[组件清单](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v1.7.11-update/SBOM.cdx.json)

本仓库提供下载与说明页，不含印相客户端的私有源码。网站摄影作品仅用于印相功能展示，未经授权请勿转载。印相为独立开发工具，与相机或手机厂商无隶属关系。
