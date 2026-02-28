package com.techpc.invoices.dto.request;

import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InvoicesUpdateRequest {
    private Long invoiceId;
    private Integer storeId;
    private Long orderId;
    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private String status;
    private String paymentMethod;
    private String notes;
}

