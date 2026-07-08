import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn — shadcn/ui 标准的 className 合并工具
 * clsx 处理条件类名，twMerge 解决 Tailwind class 冲突 (DRY)
 * @param inputs 任意类名输入
 * @returns 合并后的类名字符串
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
