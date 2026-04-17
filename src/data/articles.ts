export interface Article {
    id: number;
    title: string;
    date: string;
    author: string;
    summary?: string;
    contentSections: { title: string; text: string; code?: string }[];
    tags: string[];
  }
  
  const articlesData: Article[] = [
    {
      id: 1,
      title: "理解 JavaScript 闭包",
      date: "2030-08-10",
      author: "XXX",
      summary: "闭包是JavaScript中最重要的概念之一，本文带你彻底理解闭包原理及应用。",
      contentSections: [
        { title: "什么是闭包？", text: "闭包是指有权访问另一个函数作用域中的变量的函数。创建闭包的常见方式是在一个函数内部创建另一个函数。" },
        { title: "实际应用场景", text: "闭包常用于模块化、数据私有化、函数柯里化等场景。例如，可以使用闭包创建私有变量：", code: `function createCounter() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}` }
      ],
      tags: ["JavaScript", "前端"]
    },
    {
      id: 2,
      title: "CSS Grid 入门",
      date: "2030-08-15",
      author: "XXX",
      summary: "Grid布局是现代CSS布局神器，本文带你掌握二维布局的核心。",
      contentSections: [
        { title: "什么是Grid布局？", text: "Grid 是二维布局系统，可同时处理行和列。通过将容器定义为网格，可以轻松地将子元素放置到任何你想要的位置。" }
      ],
      tags: ["CSS", "布局"]
    },
    {
        id: 3,
        title: "React 入门",
        date: "2026-04-02",
        author: "XXX",
        contentSections: [
          {
            title: "什么是钩子函数？",
            text: "钩子函数(Hook Function)是一种编程技术，它允许开发者在程序或系统预定义的特定事件发生时，插入并执行自定义的代码。"
          }
        ],
        tags: ["CSS", "布局"]
      },
     {
  id: 4,
  title: "JavaScript 异步编程",
  date: "2026-04-17",
  author: "XXX",
  contentSections: [
    {
      title: "什么是异步编程？",
      text: "JavaScript 是单线程语言,异步编程允许程序在执行耗时操作(如网络请求、文件读取)时,不阻塞主线程,继续执行后续代码,待耗时操作完成后通过回调、Promise 或 async/await 处理结果。"
    },
    {
      title: "从回调到 Promise",
      text: "早期的异步操作依赖回调函数,但多层嵌套会导致“回调地狱”。Promise 对象代表一个异步操作的最终完成（或失败）及其结果值，通过 .then() 链式调用让异步代码更易读。"
    },
    {
      title: "async/await 语法糖",
      text: "async/await 是基于 Promise 的语法糖,它让异步代码看起来像同步代码。async 函数返回一个 Promise,await 关键字用于等待 Promise 的结果，极大简化了异步流程的控制。"
    }
  ],
  tags: ["JavaScript", "异步", "Promise", "前端开发"]
},
{
  id: 5,
  title: "CSS Flexbox 布局",
  date: "2026-04-17",
  author: "XXX",
  contentSections: [
    {
      title: "什么是 Flexbox?",
      text: "Flexbox 是一种一维布局模型，允许你在容器中对子元素进行高效的空间分配和对齐，无论是水平还是垂直方向。"
    },
    {title: "核心属性",
      text: "主要通过 justify-content(主轴对齐)、align-items(交叉轴对齐）和 flex-direction(方向）来控制布局。"
    },
    {
      title: "应用场景",
      text: "非常适合用于导航栏、居中卡片、圣杯布局以及任何需要动态调整元素大小和顺序的场景。"
    }
  ],
  tags: ["CSS", "布局", "前端"]
}
      
      
  ];
  
  export function getArticles(): Article[] {
    return articlesData;
  }
  
  export function getArticleById(id: number): Article | undefined {
    return articlesData.find(article => article.id === id);
  }