package com.techpc.returns.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReturnItemsUpdateRequest {
    private Long returnItemId;
    private Long returnId;
    private Long orderItemId;
    private Long productId;
    private Integer quantity;
    private String reason;
}

