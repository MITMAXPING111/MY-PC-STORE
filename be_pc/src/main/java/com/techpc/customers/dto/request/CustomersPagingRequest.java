package com.techpc.customers.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CustomersPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

