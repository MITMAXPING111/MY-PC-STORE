package com.techpc.shipments.dto.request;

import java.sql.Timestamp;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ShipmentsUpdateRequest {
    private Long shipmentId;
    private Integer storeId;
    private Long orderId;
    private Integer shippingMethodId;
    private String trackingNumber; // nullable
    private Timestamp shippedDate; // nullable
    private Timestamp deliveredDate; // nullable
    private String status;
    private String notes; // nullable
}

