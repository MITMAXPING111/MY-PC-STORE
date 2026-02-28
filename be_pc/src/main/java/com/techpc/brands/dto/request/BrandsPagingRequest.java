package com.techpc.brands.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BrandsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

