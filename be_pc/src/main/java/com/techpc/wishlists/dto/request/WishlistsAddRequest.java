package com.techpc.wishlists.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WishlistsAddRequest {
    private Long customerId;
    private Long productId;
}

