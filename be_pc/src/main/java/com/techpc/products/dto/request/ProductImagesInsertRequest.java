package com.techpc.products.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductImagesInsertRequest {
    private Long productId;
    private String imageUrl;
    private Integer displayOrder;
    private Boolean isMain;
}

