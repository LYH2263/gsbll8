package com.example.sixianghui.model;

import lombok.Data;
import java.util.Date;

@Data
public class Video {
    private Long id;
    private String title;
    private String speaker;
    private String description;
    private String thumbnailUrl;
    private String videoUrl;
    private String duration;
    private Date createdAt;
}
