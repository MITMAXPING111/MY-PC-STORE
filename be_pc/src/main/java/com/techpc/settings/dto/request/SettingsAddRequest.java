package com.techpc.settings.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SettingsAddRequest {
    private Integer storeId;
    private String settingKey;
    private String settingValue;
    private String settingType;
    private String description;
}

