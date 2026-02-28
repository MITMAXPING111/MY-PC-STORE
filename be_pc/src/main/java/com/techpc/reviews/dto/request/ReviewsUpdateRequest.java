package com.techpc.reviews.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReviewsUpdateRequest {
    private Long reviewId;
    private Integer rating;
    private String title;
    private String content;
    private Boolean isApproved;
}

