# 大学城美食地图

一个基于 React + Vite + Tailwind CSS 的校园美食发现网页应用，使用本地 mock 数据演示学校切换、搜索筛选、地图联动、详情弹窗、收藏和随机推荐。

## 启动方式

1. 安装 Node.js 20 或更高版本。
2. 在项目目录执行 `npm install`。
3. 运行 `npm run dev`。
4. 打开终端里显示的本地地址。

## 构建

- `npm run build`
- `npm run preview`

## 目录结构

- `src/App.tsx`：页面状态和业务逻辑
- `src/components/`：页面组件
- `src/data/restaurants.ts`：学校与餐厅 mock 数据
- `src/hooks/useLocalStorage.ts`：本地收藏与主题持久化
- `src/utils/filtering.ts`：筛选、排序、相似推荐逻辑
