package com.techpc.contactmessages.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContactMessagesPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

