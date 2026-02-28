package com.techpc.users.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UsersPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

