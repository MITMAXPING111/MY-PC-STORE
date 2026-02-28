package com.techpc.coupons.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CouponsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

