package com.techpc.brands.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BrandsUpdateRequest {
    private Integer brandId;
    private Integer storeId;
    private String brandName;
    private String brandCode;
    private String logo;
    private String description;
    private String website;
    private Boolean isActive;
}

