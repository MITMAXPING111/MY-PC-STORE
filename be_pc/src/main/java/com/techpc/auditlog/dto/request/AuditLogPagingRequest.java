package com.techpc.auditlog.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AuditLogPagingRequest {
    private Integer pageNumber;
    private Integer pageSize;
}

