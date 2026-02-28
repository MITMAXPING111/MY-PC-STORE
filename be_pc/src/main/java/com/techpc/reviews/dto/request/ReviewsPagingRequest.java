package com.techpc.reviews.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReviewsPagingRequest {
    private Integer pageNumber = 1;
    private Integer pageSize = 10;
}

