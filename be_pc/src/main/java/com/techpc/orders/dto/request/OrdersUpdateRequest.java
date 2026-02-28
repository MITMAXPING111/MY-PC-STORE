package com.techpc.orders.dto.request;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class OrdersUpdateRequest {
    private Long orderId;
    private Integer storeId;
    private Long customerId;
    private String orderCode;
    private String shippingAddress;
    private String shippingCity;
    private String shippingDistrict;
    private String shippingPostalCode;
    private BigDecimal subTotal;
    private BigDecimal shippingFee;
    private BigDecimal discountAmount;
    private BigDecimal totalAmount;
    private String paymentMethod;
    private String paymentStatus;
    private String orderStatus;
    private Boolean isActive;
    private String notes;
}

