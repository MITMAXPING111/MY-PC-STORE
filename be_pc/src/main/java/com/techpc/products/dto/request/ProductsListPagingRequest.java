package com.techpc.products.dto.request;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class ProductsListPagingRequest {
    private Integer storeId;
    private Integer categoryId;
    private Boolean includeChildren;
    private Integer brandId;
    private String keyword;
    private BigDecimal priceMin;
    private BigDecimal priceMax;
    private Boolean onlyInStock;
    private Boolean isActive;
    private Integer sort;  // 0: newest, 1: priceAsc, 2: priceDesc, 3: bestSeller, 4: mostViewed
    private Integer pageNumber;
    private Integer pageSize;
}

