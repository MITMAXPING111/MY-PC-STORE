package com.techpc.orderitems.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderItemsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

