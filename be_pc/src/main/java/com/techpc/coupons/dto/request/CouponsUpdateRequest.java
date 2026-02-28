package com.techpc.coupons.dto.request;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class CouponsUpdateRequest {
    private Integer couponId;
    private Integer storeId;
    private String couponCode;
    private String discountType;
    private BigDecimal discountValue;
    private BigDecimal minimumOrderAmount;
    private BigDecimal maximumDiscount;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Integer maxUsageCount;
    private Boolean isActive;
}

