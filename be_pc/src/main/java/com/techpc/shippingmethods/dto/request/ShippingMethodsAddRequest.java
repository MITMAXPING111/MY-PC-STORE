package com.techpc.shippingmethods.dto.request;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class ShippingMethodsAddRequest {
    private Integer storeId;
    private String methodName;
    private String methodCode;
    private String description;
    private BigDecimal baseFee;
    private Integer estimatedDays;
    private Boolean isActive;
}

