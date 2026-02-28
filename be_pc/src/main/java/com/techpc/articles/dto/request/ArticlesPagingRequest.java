package com.techpc.articles.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ArticlesPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

