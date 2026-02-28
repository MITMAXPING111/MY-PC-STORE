package com.techpc.paymentmethods.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentMethodsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

