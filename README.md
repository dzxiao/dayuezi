# DAYUEZI · 大月子手记

邓子骁的个人博客，记录前端、桌面应用、项目、阅读和生活。

视觉参考 [Miroom](https://about.miroom.com/)，沿用彩色圆点字标、滚动转场、横滚照片带和双栏列表。使用 Next.js App Router、React 和原生 CSS。

## 本地运行

    npm install
    npm run dev

打开 <http://localhost:3000>。

## 更新内容

- 在 `app/lib/blog.mjs` 的 `POSTS` 中添加文章。每篇文章的 `slug` 唯一，对应 `/notes/<slug>`；`topic` 使用 `CATEGORIES` 中的栏目名。
- 在同一文件的 `CATEGORIES` 中调整栏目和照片。在 `PROFILE` 中修改页尾关于区的 GitHub 资料卡，无需请求 GitHub API。
