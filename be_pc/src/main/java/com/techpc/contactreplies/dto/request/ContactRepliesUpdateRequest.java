package com.techpc.contactreplies.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContactRepliesUpdateRequest {
    private Long replyId;
    private Integer storeId;
    private Long messageId;
    private Long staffId;
    private String replyContent;
    private Boolean isInternal;
}

