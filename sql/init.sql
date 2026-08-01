-- Create Database
SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS sixianghui CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sixianghui;

-- Table: Books (Learning Manual) - 添加 content 字段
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

-- Table: Spaces (Special Resources) - 添加地理坐标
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

-- 丰富数据：Books (5条)
INSERT INTO books (title, author, description, content, cover_url, publisher, isbn, publish_date) VALUES 
('论持久战', '毛泽东', '《论持久战》是毛泽东于1938年5月26日至6月3日在延安抗日战争研究会上的演讲稿，是指导中国抗日战争方针的军事政治著作。', 
'《论持久战》全文约5万余字，分为21个问题进行论述。毛泽东在抗日战争的战略防御阶段即将结束的时候，从理论上全面阐述了中国抗日战争的基本问题，深刻分析了中日双方的基本特点，科学地预见了抗日战争的发展过程，提出了持久战的战略总方针和一整套作战原则。这部著作是中国共产党领导抗日战争的纲领性文献，对夺取抗日战争的最后胜利起了重要的指导作用。\n\n主要内容包括：\n1. 战争的性质与目的\n2. 敌强我弱的客观形势分析\n3. 抗日战争的三个阶段：战略防御、战略相持、战略反攻\n4. 游击战的战略地位\n5. 兵民是胜利之本的思想', 
'https://img1.baidu.com/it/u=3764609109,2737849163&fm=253&app=138&f=JPEG?w=800&h=1067', 
'人民出版社', '9787010001234', '1938-05-26'),

('毛泽东选集', '毛泽东', '收录毛泽东同志从1926年至1957年的重要著作，是毛泽东思想的集中体现。', 
'《毛泽东选集》是毛泽东思想的重要载体，集中反映了中国共产党领导中国人民进行革命和建设的历史经验。选集分为五卷，收入的文章和讲话都是经过作者审定的，代表了毛泽东思想的精华。\n\n第一卷主要收录1926-1937年期间的文章，包括《中国社会各阶级的分析》《湖南农民运动考察报告》《星星之火，可以燎原》等重要著作。这些著作奠定了中国革命的理论基础。', 
'https://img1.baidu.com/it/u=1604501700,2694606359&fm=253&fmt=auto&app=138&f=JPEG?w=400&h=571', 
'人民出版社', '9787010002345', '1991-06-01'),

('共产党宣言', '马克思, 恩格斯', '马克思主义诞生的标志性著作，阐述了科学社会主义的基本原理。', 
'《共产党宣言》发表于1848年，是马克思和恩格斯为共产主义者同盟起草的纲领，全文贯穿马克思主义的历史观，是马克思主义诞生的重要标志。\n\n宣言正文分为四章：\n第一章 资产者和无产者\n第二章 无产者和共产党人\n第三章 社会主义的和共产主义的文献\n第四章 共产党人对各种反对党派的态度\n\n宣言第一次全面系统地阐述了科学社会主义理论，指出共产主义运动已成为不可抗拒的历史潮流。', 
'https://p1.img.cctvpic.com/photoworkspace/contentimg/2018/04/25/2018042519022814616.jpg', 
'人民出版社', '9787010003456', '2018-04-01');

-- 丰富数据：Spaces (1条红色基地)
INSERT INTO spaces (title, location, description, image_url, open_hours, latitude, longitude) VALUES
('中共一大会址', '上海市黄浦区兴业路76号', '中国共产党第一次全国代表大会会址，是中国共产党的诞生地。1921年7月23日，中国共产党第一次全国代表大会在此召开，宣告了中国共产党的诞生。会址原为石库门建筑，现辟为纪念馆，展示了中共创建时期的珍贵史料。', 
'https://qcloud.dpfile.com/pc/I6wT1ZlXY6BIsZjl2ec0ZY9YN_-wvm5bdjx_V80wgyhNIYslSlGEPeQVyA4hZRCP.jpg', '周二至周日 09:00-17:00', 31.220487, 121.473980);



-- 丰富数据：Videos (1条)
INSERT INTO videos (title, speaker, description, thumbnail_url, video_url, duration) VALUES
('不忘初心，牢记使命', '习近平', '习近平总书记关于"不忘初心、牢记使命"的重要论述，深刻阐明了中国共产党人的初心和使命，激励全党同志为实现中华民族伟大复兴而不懈奋斗。', 
'https://img.redocn.com/sheji/20220108/buwangchuxinlaojishimingchuangyizitisheji_12142777.jpg.400.jpg', 
'https://my-bucket-i0z2qmk-1259428496.cos.ap-beijing.myqcloud.com/b68f73d7519a4673a7ecea3ef37b924a.mp4', '15:20');
