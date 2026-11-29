#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Antigravity Liquid Glass - Python Skin Manager (v2.2.0)
"""

import os
import sys

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CLI_JS = os.path.join(ROOT_DIR, "SkinManager", "cli.js")

def run_node_cli(args):
    cmd = f'node "{CLI_JS}" {" ".join(args)}'
    return os.system(cmd)

def main():
    if len(sys.argv) > 1:
        run_node_cli(sys.argv[1:])
        return

    # Interactive Console Menu
    while True:
        os.system('cls' if os.name == 'nt' else 'clear')
        print("==================================================")
        print("  ✨ Antigravity Liquid Glass 管理中心 (v2.2.0)")
        print("==================================================")
        print(" [1] 查看当前状态 (Status)")
        print(" [2] 立即注入并启用皮肤 (Enable Skin)")
        print(" [3] 停用皮肤并恢复原生主题 (Disable Skin)")
        print(" [4] 切换主题 (Switch Theme)")
        print(" [5] 一键修复与更新适配 (Repair Skin)")
        print(" [6] 创建皮肤备份 (Backup Skin)")
        print(" [7] 还原历史备份 (Restore Skin)")
        print(" [8] 启动后台守护监测 (Daemon)")
        print(" [0] 退出")
        print("==================================================")
        choice = input("请选择操作 [0-8]: ").strip()

        if choice == "1":
            run_node_cli(["status"])
            input("\n按回车键继续...")
        elif choice == "2":
            run_node_cli(["enable"])
            input("\n按回车键继续...")
        elif choice == "3":
            run_node_cli(["disable"])
            input("\n按回车键继续...")
        elif choice == "4":
            print("\n可选主题列表:")
            print(" 1. ios-flow     (原版 iOS 流光 - 经典蓝紫银白)")
            print(" 2. landscape    (自然风景 - 暮色雪山与极光晨雾)")
            print(" 3. curry        (库里 30 - 金州勇士荣耀蓝金)")
            print(" 4. liquid-glass (Liquid Glass - 极致通透水晶)")
            print(" 5. custom       (自定义主题)")
            t_choice = input("输入主题代号或名称: ").strip()
            mapping = {
                "1": "ios-flow", "ios": "ios-flow",
                "2": "landscape", "land": "landscape", "fj": "landscape",
                "3": "curry", "kl": "curry", "warriors": "curry",
                "4": "liquid-glass", "glass": "liquid-glass",
                "5": "custom"
            }
            theme_id = mapping.get(t_choice, t_choice)
            run_node_cli(["switch", theme_id])
            input("\n按回车键继续...")
        elif choice == "5":
            run_node_cli(["repair"])
            input("\n按回车键继续...")
        elif choice == "6":
            note = input("请输入备份备注 (可选): ").strip()
            run_node_cli(["backup", note])
            input("\n按回车键继续...")
        elif choice == "7":
            run_node_cli(["restore"])
            input("\n按回车键继续...")
        elif choice == "8":
            print("启动守护模式，按 Ctrl+C 可停止...")
            run_node_cli(["daemon"])
        elif choice == "0":
            break

if __name__ == "__main__":
    main()
