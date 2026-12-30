# 数字电路章节题库

基于两份《数字电路章节测验题目汇总》整理的静态练习站：7 章、210 题。选择、判断按《含答案》文档原文判分；填空和简答揭晓答案后自评。发现原文口径冲突时，解析中另列核对说明，不改变判分依据。学习记录只保存在当前浏览器。

直接打开 `index.html` 即可使用。GitHub Pages 从 `main` 分支的根目录发布。

## 核验

```sh
python3 tools/import_bank.py 题目文档.docx 含答案文档.docx --check
node tools/test_bank.cjs
```

去掉 `--check` 可用两份原始文档重新生成 `data.js`。原始 DOCX 不随站点发布。
