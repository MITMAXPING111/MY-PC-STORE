package com.techpc.products.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductImagesGetByProductIdPagingRequest {
    private Long productId;
    private Integer pageNumber;
    private Integer pageSize;
}

