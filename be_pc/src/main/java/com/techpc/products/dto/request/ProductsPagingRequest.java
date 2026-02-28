package com.techpc.products.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

