package com.example.sixianghui.model;

import lombok.Data;
import java.math.BigDecimal;
import java.util.Date;

@Data
public class Space {
    private Long id;
    private String title;
    private String location;
    private String description;
    private String imageUrl;
    private String openHours;
    private BigDecimal latitude;  // 纬度
    private BigDecimal longitude;  // 经度
    private Date createdAt;
}
