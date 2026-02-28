package com.techpc.reviews.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReviewsAddRequest {
    private Integer storeId;
    private Long productId;
    private Long customerId;
    private Long orderId;
    private Integer rating;
    private String title;
    private String content;
}

