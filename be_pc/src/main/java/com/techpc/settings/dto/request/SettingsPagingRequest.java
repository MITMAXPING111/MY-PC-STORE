package com.techpc.settings.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SettingsPagingRequest {
    private Integer pageNumber = 1;
    private Integer pageSize = 10;
}

