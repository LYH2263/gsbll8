package com.example.sixianghui.model;

import lombok.Data;
import java.util.Date;

@Data
public class Book {
    private Long id;
    private String title;
    private String author;
    private String description;
    private String content;  // 书籍正文内容
    private String coverUrl;
    private String publisher;  // 出版社
    private String isbn;  // 图书编号
    private Date publishDate;
    private Date createdAt;
}
