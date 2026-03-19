# wordbank

wordbank 是一个 npm 包，用于提供各种分类的文案数据。

## 安装

```bash
npm install wordbank
```

## 使用方法

```javascript
// 导入 wordbank 包
const wordbank = require('wordbank');

// 获取所有分类数据
const allCategories = wordbank.allCategories;

// 获取特定分类数据
const lifeData = wordbank.lifeData;
const loveData = wordbank.loveData;
// 其他分类类似...
```

## 分类列表

- life: 生活
- love: 爱情
- friendship: 友情
- family: 亲情
- travel: 旅行
- food: 美食
- work: 工作
- life-style: 生活方式
- spring-festival: 春节
- birthday: 生日
- national-day: 国庆节
- teacher-day: 教师节
- new-year: 新年
- labor-day: 劳动节
- children-day: 儿童节
- mid-autumn: 中秋节

## 数据结构

每个分类包含以下结构：

```javascript
{
  id: '分类ID',
  name: '分类名称',
  content: [
    {
      text: '文案内容'
    },
    // 更多文案...
  ]
}
```
