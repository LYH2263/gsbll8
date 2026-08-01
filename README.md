# 思想汇 - 红色思想平台 (Sixianghui)

## 项目描述
“思想汇”是一个专为《Web程序设计》课程设计的红色文化教育平台。旨在通过经典研读、红色地图资源和教学视频等板块，传承红色基因，弘扬革命精神。

## 技术栈
- **后端**: Spring Boot 3.2.1, MyBatis, MySQL 8.0
- **前端**: HTML5, Tailwind CSS, 原生 JavaScript (AJAX)
- **基础设施**: Docker, Docker Compose (支持阿里云镜像加速)

## 核心模块
1. **首页**: 平台概览与特色功能展示。
2. **学习手册**: 经典红色书籍/著作列表。
3. **专题资源**: 革命圣地与红色地图资源信息。
4. **教学视频**: 党史微课与纪录片精选。

## 目录结构
```
sixianghui/
├── src/
│   ├── main/
│   │   ├── java/com/example/sixianghui/  # 后端代码 (Controller, Service, DAO, Model)
│   │   └── resources/
│   │       ├── static/                   # 前端资源 (HTML, CSS, JS)
│   │       └── application.yml           # 配置文件
├── sql/
│   └── init.sql                          # 数据库初始化脚本
├── Dockerfile                            # 应用容器配置
├── docker-compose.yml                    # 服务编排配置
├── settings.xml                          # Maven 阿里云镜像配置
└── pom.xml                               # Maven 依赖管理
```

## 启动指南 (一键启动)
前提条件：已安装 Docker Desktop。

1. 在项目根目录下打开终端。
2. 运行以下命令：
   ```bash
   docker compose up --build -d
   ```
3. 等待容器启动完成。访问应用：
   **[http://localhost:8748](http://localhost:8748)**

注意: `由于测试数据 需要找网络资源 图片视频 很麻烦，所以只提供数据库中这些`

## 账号信息
- 数据库: `root` / `root`
- 数据库外部端口: `33748` (防止与本地 3306 冲突)

## 功能与验证
- **数据持久化**: 数据存储在 MySQL 中，重启容器不丢失（使用 Volume 挂载）。
- **响应式设计**: 兼容桌面端与移动端（Tailwind CSS）。
- **删除功能**: 所有详情页（学习手册、专题资源、教学视频）均支持条目删除，并配有自定义**毛玻璃风格 (Glassmorphism)** 模态框提示。
- **构建优化**: 配置了阿里云 Maven 镜像，国内构建速度飞快。
