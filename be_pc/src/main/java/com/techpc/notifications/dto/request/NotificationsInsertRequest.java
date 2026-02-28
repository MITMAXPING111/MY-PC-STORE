package com.techpc.notifications.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationsInsertRequest {
    private Integer storeId;
    private Long userId;
    private String title;
    private String message;
    private String type;
    private Long relatedEntityId;
}

