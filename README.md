# 印相 · 水印创作

[**下载印相 0.37.2 安装包（Windows x64，55.5 MiB）**](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v0.37.2/YinXiang-0.37.2-Windows-x64-Setup.exe)　·　[SHA-256 校验文件](https://github.com/LayProgrammer/YinXiang-Downloads/releases/download/v0.37.2/SHA256SUMS.txt)

印相支持批量添加和去除华为影像水印。选择照片后可逐张读取机型和拍摄参数，并排查看原图与处理效果，再导出满意的照片。安装包内含六种水印样式、动态照片封面处理和本地项目管理功能。

### 0.37.2 新增安装位置选择

- **首次安装**时可以保留默认位置，点击「浏览」选择其他磁盘上的文件夹，或直接输入路径，例如 `D:\应用\印相`。点击「下一步」核对位置，再点「安装」。
- **升级**时安装程序会自动填入上次的安装目录。要换盘，请先在 Windows 的「设置 → 应用」中卸载旧版，再运行新版安装包。
- **项目和照片副本**保存在当前 Windows 用户目录。卸载会保留已保存的项目，更改程序安装位置不会迁移这些数据。

### 安装与校验

支持 Windows 10 版本 2004 或更高版本、Windows 11 的 x64 系统。安装后可从开始菜单或桌面打开「印相」。无需单独安装 Python。缺少 WebView2 的电脑首次安装需要联网从微软获取该组件。

照片在本机处理。请保管好原片，画内水印修补的效果建议放大检查后再导出。

本版本未进行代码签名，Windows 可能显示「未知发布者」。请核对下载来源和 SHA-256 校验值。

```text
551274609bf74a75c0a9bc32379d525f16b491eee1d8f5c4569c6ba4d8026283
```

印相为独立开发的照片工具，与华为公司没有隶属关系。演示图片出处和第三方许可随软件附在安装目录的「许可」文件夹中。

[查看所有版本](https://github.com/LayProgrammer/YinXiang-Downloads/releases)
