package com.techpc.wishlists.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WishlistsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

