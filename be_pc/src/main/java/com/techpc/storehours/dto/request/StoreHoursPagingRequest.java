package com.techpc.storehours.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StoreHoursPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

