package com.techpc.returns.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReturnsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

