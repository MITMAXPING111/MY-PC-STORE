package com.techpc.stores.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StoresPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

