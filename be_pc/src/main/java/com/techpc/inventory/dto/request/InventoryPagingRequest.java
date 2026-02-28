package com.techpc.inventory.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InventoryPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

