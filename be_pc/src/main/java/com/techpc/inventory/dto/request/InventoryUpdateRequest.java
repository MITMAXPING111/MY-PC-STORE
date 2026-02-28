package com.techpc.inventory.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
public class InventoryUpdateRequest {
    private Long inventoryId;
    private Integer storeId;
    private Long productId;
    private Integer quantityIn;
    private Integer quantityOut;
    private String transactionType;
    private LocalDateTime transactionDate;
    private String notes;
}

