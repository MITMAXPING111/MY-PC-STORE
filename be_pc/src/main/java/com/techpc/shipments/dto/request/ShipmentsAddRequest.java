package com.techpc.shipments.dto.request;

import java.sql.Timestamp;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ShipmentsAddRequest {
    private Integer storeId;
    private Long orderId;
    private Integer shippingMethodId;
    private String trackingNumber; // nullable
    private Timestamp shippedDate; // nullable
    private Timestamp deliveredDate; // nullable
    private String status; // default 'Pending' if null
    private String notes; // nullable
}

