package com.techpc.paymentmethods.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentMethodsUpdateRequest {
    private Integer paymentMethodId;
    private Integer storeId;
    private String methodName;
    private String methodCode;
    private String description;
    private Boolean isActive;
}

