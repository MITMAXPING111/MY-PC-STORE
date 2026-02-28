package com.techpc.auditlog.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AuditLogInsertRequest {
    private Integer storeId;
    private Long userId;
    private String action;
    private String entityType;
    private Long entityId;
    private String oldValue;
    private String newValue;
    private String ipAddress;
}

