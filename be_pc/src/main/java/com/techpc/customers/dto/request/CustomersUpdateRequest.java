package com.techpc.customers.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
public class CustomersUpdateRequest {
    private Long customerId;
    private Integer storeId;
    private Long userId;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String gender;
    private LocalDate dateOfBirth;
    private String address;
    private String city;
    private String district;
    private String postalCode;
    private String customerCode;
    private Boolean isActive;
}

