package com.techpc.contactmessages.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContactMessagesUpdateRequest {
    private Long messageId;
    private Integer storeId;
    private Long customerId;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String subject;
    private String message;
    private String messageType;
    private String status;
    private Boolean isRead;
}

