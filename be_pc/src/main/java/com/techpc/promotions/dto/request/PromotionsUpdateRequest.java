package com.techpc.promotions.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class PromotionsUpdateRequest {
    private Integer promotionId;
    private Integer storeId;
    private String promotionName;
    private String promotionCode;
    private String description;
    private String discountType;
    private BigDecimal discountValue;
    private BigDecimal minimumOrderAmount;
    private BigDecimal maximumDiscount;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Integer maxUsageCount;
    private Boolean isActive;
}

