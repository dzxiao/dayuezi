export const PROFILE = {
  handle: 'dzxiao',
  bio: '编程吴彦祖，代码彭于晏',
  github: 'https://github.com/dzxiao',
  avatar: 'https://avatars.githubusercontent.com/u/88229583?v=4&s=256',
};

// 照片用作栏目配图；栏目名称同时供首页筛选和文章标签使用。
export const CATEGORIES = [
  { name: 'Front-end', label: '前端', image: 'nail', color: 0 },
  { name: 'Projects', label: '项目', image: 'flower', color: 3 },
  { name: 'Desktop Apps', label: '桌面应用', image: 'accessory', color: 4 },
  { name: 'Reading', label: '阅读', image: 'sewing', color: 1 },
  { name: 'Everyday Life', label: '生活', image: 'baking', color: 5 },
];

export const POSTS = [
  {
    number: '05',
    slug: 'a-note-worth-keeping',
    topic: '生活',
    title: '日常手记可以写多短？',
    summary: '从一个动作、一句话或一个突然冒出来的问题开始。',
    paragraphs: [
      '日常手记只记一件事就够了。与其写「今天很忙」，不如写「关电脑前又把书桌擦了一遍」。前者是在评价一天，后者留下一件以后还能想象的事。',
      '当天没想清楚的部分也可以留下。写一句当时在犹豫什么，等再遇到类似的情况，就有了一份可以对照的记录。',
      '如果只有一句可写，那就停在那里。一篇笔记能留下一个细节，已经完成了它的工作。',
    ],
  },
  {
    number: '04',
    slug: 'reading-notes-in-three-lines',
    topic: '阅读',
    title: '把一页书读成三行笔记',
    summary: '写清出处、自己的理解，以及下次想追问的事。',
    paragraphs: [
      '第一行留给出处：书名、章节和页码。电子书的页码会随设置变化，必要时记下能搜索到的几个字。',
      '第二行合上书再写，用自己的话说刚才读到的意思。碰到说不清的地方，可以标出来，看看自己究竟卡在一个术语，还是一个没有说透的推论。',
      '第三行留一个问题。可以是「这个说法在什么时候不成立？」也可以是「它和之前读到的哪段话有关？」以后回看笔记时，问题能提示当时为什么停在这一页。',
    ],
  },
  {
    number: '03',
    slug: 'from-vue-to-next',
    topic: '项目',
    title: '从 Vue 博客到 DAYUEZI',
    summary: '首页负责逛，文章页负责读：这个博客怎样把两件事放在一起。',
    paragraphs: [
      '这个博客从早期的 Vue 项目延续下来。DAYUEZI 用 Next.js 重新搭建，首页用滚动、横移和照片卡片串联几个栏目，阅读页则用简单的排版把位置留给正文。',
      '每篇文章都有自己的地址。可以从首页先看预览，读下去时再打开全文；如果朋友已经发来了某一篇的链接，也可以直接从那篇开始。',
      '技术、项目、阅读和生活在首页共用同一份手记列表。添加一篇文章时，只要选择合适的栏目，首页筛选和阅读页就能一起使用它。',
    ],
  },
  {
    number: '02',
    slug: 'react-learning-notes',
    topic: '前端',
    title: 'React 练习可以从哪里开始？',
    summary: '用一个可筛选的列表练习组件、状态和键盘交互。',
    paragraphs: [
      '一个可筛选的列表足以串起 React 的几项基础能力：用组件表达界面，用 props 传入数据，再用 state 记录用户选中的分类。',
      '列表可以直接根据选中的分类和原始数据计算。这样，点击筛选按钮只需要改一个值，也省去了同步两份列表的工作。',
      '做完筛选后，可以用键盘走一遍：用 Tab 移到按钮，切换分类，进入一篇文章，再返回列表。也试试没有文章的分类，看看页面有没有解释列表为什么是空的。',
    ],
  },
  {
    number: '01',
    slug: 'electron-first-steps',
    topic: '桌面应用',
    title: 'Electron 桌面应用的起点',
    summary: '从建立第一个窗口，到弄清页面和主进程各自负责的事。',
    paragraphs: [
      '开始练习 Electron 时，可以先做一个能打开窗口并显示界面的例子，观察启动入口和页面代码分别在哪里运行。',
      'Electron 的主进程负责窗口和应用生命周期，渲染进程负责页面。界面需要与主进程沟通时，可以先挑一项具体操作，顺着这项操作追踪消息的来回路径。',
      '确认这条路径后，再继续做窗口状态、菜单或打包，每次只加一项能力，方便定位问题。',
    ],
  },
];
