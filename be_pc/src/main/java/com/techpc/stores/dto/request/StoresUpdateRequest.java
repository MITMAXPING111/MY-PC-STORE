package com.techpc.stores.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StoresUpdateRequest {
    private Integer storeId;
    private String storeName;
    private String storeCode;
    private String address;
    private String phone;
    private String email;
    private String website;
    private String description;
    private String logo;
    private Boolean isActive;
}

