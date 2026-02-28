package com.techpc.shippingmethods.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ShippingMethodsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

