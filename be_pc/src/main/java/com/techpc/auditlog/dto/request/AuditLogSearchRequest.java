package com.techpc.auditlog.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
public class AuditLogSearchRequest {
    private Integer storeId;
    private Long userId;
    private String action;
    private String entityType;
    private Long entityId;
    private LocalDateTime fromDate;
    private LocalDateTime toDate;
    private Integer pageNumber;
    private Integer pageSize;
}

