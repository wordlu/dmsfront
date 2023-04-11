<p align="center">
  <img width="320" src="./src/assets/images/logo.png">
</p>


<p align="center">
  <b>更新文档：</b>
  <a href="./update.md">
    update.md
  </a>
</p>



## clone&develop

```bash
# 克隆地址
git clone git@gitlab.com:ld_company/data_process/web/data-management-system.git

# NEXT
cd Data-Management-System

# 初始化
npm install

# 启动
npm run dev
```

访问网址 http://localhost:9527

外网访问链接 http://118.194.240.188:10088/

## 测试账号

```bash
#用户
user：ld1

#密码
password:123456
```

## Build

```bash
# 打包测试环境
npm run build:stage

# 打包线上环境
npm run build:prod
```

## Advanced

```bash
# preview the release environment effect
npm run preview

# preview the release environment effect + static resource analysis
npm run preview -- --report

# code format check
npm run lint

# code format check and auto fix
npm run lint -- --fix
```






