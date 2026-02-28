package com.techpc.roles.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RolesUpdateRequest {
    private Integer roleId;
    private String roleName;
    private String description;
    private Boolean isActive;
}

