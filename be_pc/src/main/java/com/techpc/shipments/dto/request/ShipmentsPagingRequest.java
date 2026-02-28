package com.techpc.shipments.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ShipmentsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

