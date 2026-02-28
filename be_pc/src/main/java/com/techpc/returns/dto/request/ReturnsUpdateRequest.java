package com.techpc.returns.dto.request;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class ReturnsUpdateRequest {
    private Long returnId;
    private String reason;
    private String status;
    private LocalDateTime approvedDate;
    private BigDecimal refundAmount;
    private String notes;
}

