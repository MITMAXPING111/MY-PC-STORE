package com.techpc.users.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UsersUpdateRequest {
    private Long userId;
    private Integer storeId;
    private Integer roleId;
    private String username;
    private String email;
    private String passwordHash;
    private String fullName;
    private String phoneNumber;
    private String avatar;
    private Boolean isActive;
}

