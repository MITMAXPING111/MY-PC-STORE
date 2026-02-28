package com.techpc.returns.dto.request;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class ReturnsAddRequest {
    private Integer storeId;
    private Long orderId;
    private String reason;
    private String status;
    private BigDecimal refundAmount;
    private String notes;
}

