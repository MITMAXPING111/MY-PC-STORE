package com.techpc.storehours.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StoreHoursSearchRequest {
    private Integer storeId;
    private Integer dayOfWeek;
    private Boolean isOpen;
}

