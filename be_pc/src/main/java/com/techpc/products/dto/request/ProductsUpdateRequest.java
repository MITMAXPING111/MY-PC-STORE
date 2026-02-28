package com.techpc.products.dto.request;

import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class ProductsUpdateRequest {
    private Long productId;
    private Integer storeId;
    private Integer categoryId;
    private Integer brandId;
    private String productName;
    private String productCode;
    private String description;
    private Object specifications; // Can be Object or String
    private BigDecimal price;
    private BigDecimal discountPrice;
    private Integer quantity;
    private String sku;
    private String featuredImage;
    private Integer viewCount; // optional
    private Integer salesCount; // optional
    private BigDecimal rating; // optional (0-5, scale 2)
    private Boolean isActive;

    /**
     * Convert specifications to JSON string if it's an object
     */
    public String getSpecificationsAsJson() {
        if (specifications == null) {
            return null;
        }

        // If it's already a string, return as is
        if (specifications instanceof String) {
            return (String) specifications;
        }

        // If it's an object (Map), convert to JSON string
        try {
            ObjectMapper mapper = new ObjectMapper();
            return mapper.writeValueAsString(specifications);
        } catch (Exception e) {
            return null;
        }
    }
}
