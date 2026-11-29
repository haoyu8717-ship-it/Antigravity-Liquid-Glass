@echo off
chcp 65001 >nul
title Antigravity Liquid Glass 皮肤与空间中心 (v2.2.0)

cd /d "%~dp0"
if not exist "..\node_modules\webwallgl" (
    echo [提示] 检测到尚未安装依赖 webwallgl，正在自动运行 npm install ...
    pushd ..
    call npm install
    popd
)
node cli.js status

:MENU
echo.
echo ==================================================
echo   ✨ Antigravity Liquid Glass 管理中心 (v2.2.0)
echo ==================================================
echo  [1] 查看当前状态 (Status)
echo  [2] 立即注入并启用皮肤 (Enable Skin)
echo  [3] 停用皮肤并恢复原生主题 (Disable Skin)
echo  [4] 切换为 原版 iOS 流光 (Apple Flow)
echo  [5] 切换为 自然风景 (Alpine Sunset & Aurora)
echo  [6] 切换为 库里 30 (Warriors Blue & Gold)
echo  [7] 切换为 Liquid Glass 极致透明
echo  [8] 一键自检与自动修复 (Repair Skin)
echo  [S] 升级/维护开机启动加载画面 (Splash Screen)
echo  [V] 恢复官方原生单色启动画面 (Restore Splash)
echo  [9] 创建皮肤快照备份 (Backup Skin)
echo  [R] 还原历史备份 (Restore Skin)
echo  [D] 启动后台自启守护 (Daemon)
echo  [0] 退出
echo ==================================================
set /p choice="请选择操作: "

if "%choice%"=="1" (
    node cli.js status
    pause
    goto MENU
)
if "%choice%"=="2" (
    node cli.js enable
    pause
    goto MENU
)
if "%choice%"=="3" (
    node cli.js disable
    pause
    goto MENU
)
if "%choice%"=="4" (
    node cli.js switch ios-flow
    pause
    goto MENU
)
if "%choice%"=="5" (
    node cli.js switch landscape
    pause
    goto MENU
)
if "%choice%"=="6" (
    node cli.js switch curry
    pause
    goto MENU
)
if "%choice%"=="7" (
    node cli.js switch liquid-glass
    pause
    goto MENU
)
if "%choice%"=="8" (
    node cli.js repair
    pause
    goto MENU
)
if /i "%choice%"=="S" (
    node cli.js patch-splash
    pause
    goto MENU
)
if /i "%choice%"=="V" (
    node cli.js restore-splash
    pause
    goto MENU
)
if "%choice%"=="9" (
    set /p note="请输入备份备注 (可选直接回车): "
    node cli.js backup %note%
    pause
    goto MENU
)
if /i "%choice%"=="R" (
    node cli.js restore
    pause
    goto MENU
)
if /i "%choice%"=="D" (
    node cli.js daemon
    goto MENU
)
if "%choice%"=="0" (
    exit
)

echo 无效选项，请重新输入。
goto MENU
