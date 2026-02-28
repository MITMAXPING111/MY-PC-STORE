package com.techpc.invoices.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InvoicesPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

