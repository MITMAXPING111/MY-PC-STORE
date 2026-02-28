package com.techpc.categories.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CategoriesPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

