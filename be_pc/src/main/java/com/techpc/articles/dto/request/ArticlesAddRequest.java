package com.techpc.articles.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ArticlesAddRequest {
    private Integer storeId;
    private String title;
    private String content;
    private String category;
    private String author;
    private String featuredImage;
    private Boolean isPublished;
}

