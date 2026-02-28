package com.techpc.promotions.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PromotionsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

