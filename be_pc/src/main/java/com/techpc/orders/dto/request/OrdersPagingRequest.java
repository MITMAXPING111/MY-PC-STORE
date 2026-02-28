package com.techpc.orders.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrdersPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

