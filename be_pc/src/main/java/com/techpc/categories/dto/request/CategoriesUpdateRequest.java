package com.techpc.categories.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CategoriesUpdateRequest {
    private Integer categoryId;
    private Integer storeId;
    private String categoryName;
    private String categoryCode;
    private String description;
    private Integer parentCategoryId;
    private String icon;
    private Integer displayOrder;
    private Boolean isActive;
}
