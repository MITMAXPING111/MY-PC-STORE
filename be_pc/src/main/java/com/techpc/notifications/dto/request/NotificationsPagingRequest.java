package com.techpc.notifications.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationsPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

