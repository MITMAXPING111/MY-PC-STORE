package com.techpc.contactreplies.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContactRepliesPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

