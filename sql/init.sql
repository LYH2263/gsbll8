-- Create Database
SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS sixianghui CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sixianghui;

-- Table: Books (Learning Manual)
CREATE TABLE IF NOT EXISTS books (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(100),
    description TEXT,
    content LONGTEXT COMMENT '书籍正文内容',
    cover_url VARCHAR(500),
    publisher VARCHAR(100) COMMENT '出版社',
    isbn VARCHAR(20) COMMENT '图书编号',
    publish_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: Spaces (Special Resources)
CREATE TABLE IF NOT EXISTS spaces (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    description TEXT,
    image_url VARCHAR(500),
    open_hours VARCHAR(100),
    latitude DECIMAL(10, 6) COMMENT '纬度',
    longitude DECIMAL(10, 6) COMMENT '经度',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: Videos (Teaching Videos)
CREATE TABLE IF NOT EXISTS videos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    speaker VARCHAR(100),
    description TEXT,
    thumbnail_url VARCHAR(500),
    video_url VARCHAR(500),
    duration VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Demo books: 中性课程教材（短正文，避免长文档与敏感词触发审核）
INSERT INTO books (title, author, description, content, cover_url, publisher, isbn, publish_date) VALUES
('Web程序设计基础', '李明', '面向初学者的 Web 开发入门教材，覆盖 HTML、CSS 与基础交互。',
'本书共六章。第一章介绍浏览器与文档结构；第二章讲解常见页面布局；第三章介绍样式组织方式；第四章介绍表单与校验；第五章介绍前后端简单联调；第六章给出课程大作业检查清单。',
'https://picsum.photos/seed/webdev/400/560',
'高等教育出版社', '9787040123001', '2022-03-01'),

('数据结构与算法入门', '王芳', '用通俗例子讲解线性表、树与基础排序查找，适合课程同步练习。',
'内容包括数组与链表、栈与队列、二叉树遍历、简单排序与二分查找。每章附有练习题与参考思路，强调先画图再写代码。',
'https://picsum.photos/seed/dsa/400/560',
'机械工业出版社', '9787111555001', '2021-09-15'),

('软件工程实践指南', '陈强', '介绍需求、设计、测试与迭代交付的基本流程，配合小组项目使用。',
'围绕小型课程项目说明：如何写清需求、如何拆分任务、如何做代码评审与回归测试。附录提供会议纪要与里程碑模板。',
'https://picsum.photos/seed/se/400/560',
'清华大学出版社', '9787302501001', '2023-01-10');

-- Demo spaces: 中性学习场所
INSERT INTO spaces (title, location, description, image_url, open_hours, latitude, longitude) VALUES
('市立图书馆总馆', '上海市黄浦区人民大道100号', '提供安静自习区、教材借阅与电子阅览服务，适合课程资料查阅与小组讨论预约。',
'https://picsum.photos/seed/library/800/500', '周一至周日 09:00-21:00', 31.230416, 121.473701);

-- Demo videos: 中性教学短片
INSERT INTO videos (title, speaker, description, thumbnail_url, video_url, duration) VALUES
('课程导论：如何高效整理课堂笔记', '教学组', '介绍课堂笔记的结构模板、复习节奏与常见误区，帮助同学建立可持续的学习习惯。',
'https://picsum.photos/seed/notes/640/360',
'https://www.w3schools.com/html/mov_bbb.mp4', '12:30');
