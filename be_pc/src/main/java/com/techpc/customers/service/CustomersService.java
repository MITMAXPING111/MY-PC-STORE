package com.techpc.customers.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.techpc.customers.dto.request.CustomersAddRequest;
import com.techpc.customers.dto.request.CustomersPagingRequest;
import com.techpc.customers.dto.request.CustomersSearchRequest;
import com.techpc.customers.dto.request.CustomersUpdateRequest;
import com.techpc.model.ApiResponse;
import com.techpc.model.ResPageCommonApi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class CustomersService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    public ApiResponse<?> add(CustomersAddRequest request) {
        return jdbcTemplate.execute("{call SP_Customers_Insert(?,?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, request.getStoreId());
                    
                    if (request.getUserId() != null) {
                        cs.setLong(2, request.getUserId());
                    } else {
                        cs.setNull(2, Types.BIGINT);
                    }

                    cs.setString(3, request.getFullName());
                    cs.setString(4, request.getEmail());

                    if (request.getPhoneNumber() != null) {
                        cs.setString(5, request.getPhoneNumber());
                    } else {
                        cs.setNull(5, Types.VARCHAR);
                    }

                    if (request.getGender() != null) {
                        cs.setString(6, request.getGender());
                    } else {
                        cs.setNull(6, Types.NVARCHAR);
                    }

                    if (request.getDateOfBirth() != null) {
                        cs.setDate(7, java.sql.Date.valueOf(request.getDateOfBirth()));
                    } else {
                        cs.setNull(7, Types.DATE);
                    }

                    if (request.getAddress() != null) {
                        cs.setString(8, request.getAddress());
                    } else {
                        cs.setNull(8, Types.NVARCHAR);
                    }

                    if (request.getCity() != null) {
                        cs.setString(9, request.getCity());
                    } else {
                        cs.setNull(9, Types.NVARCHAR);
                    }

                    if (request.getDistrict() != null) {
                        cs.setString(10, request.getDistrict());
                    } else {
                        cs.setNull(10, Types.NVARCHAR);
                    }

                    if (request.getPostalCode() != null) {
                        cs.setString(11, request.getPostalCode());
                    } else {
                        cs.setNull(11, Types.VARCHAR);
                    }

                    if (request.getCustomerCode() != null) {
                        cs.setString(12, request.getCustomerCode());
                    } else {
                        cs.setNull(12, Types.VARCHAR);
                    }

                    if (request.getIsActive() != null) {
                        cs.setBoolean(13, request.getIsActive());
                    } else {
                        cs.setBoolean(13, true);
                    }

                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    Map<String, Object> data = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        @SuppressWarnings("unchecked")
                                        Map<String, Object> parsedData = objectMapper.readValue(dataJson, Map.class);
                                        data = parsedData;
                                    } catch (Exception e) {
                                        data = new LinkedHashMap<>();
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Thêm khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 201 : 400)
                            .build();
                });
    }

    public ApiResponse<?> update(CustomersUpdateRequest request) {
        return jdbcTemplate.execute("{call SP_Customers_Update(?,?,?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, request.getCustomerId());
                    cs.setInt(2, request.getStoreId());
                    
                    if (request.getUserId() != null) {
                        cs.setLong(3, request.getUserId());
                    } else {
                        cs.setNull(3, Types.BIGINT);
                    }

                    cs.setString(4, request.getFullName());
                    cs.setString(5, request.getEmail());

                    if (request.getPhoneNumber() != null) {
                        cs.setString(6, request.getPhoneNumber());
                    } else {
                        cs.setNull(6, Types.VARCHAR);
                    }

                    if (request.getGender() != null) {
                        cs.setString(7, request.getGender());
                    } else {
                        cs.setNull(7, Types.NVARCHAR);
                    }

                    if (request.getDateOfBirth() != null) {
                        cs.setDate(8, java.sql.Date.valueOf(request.getDateOfBirth()));
                    } else {
                        cs.setNull(8, Types.DATE);
                    }

                    if (request.getAddress() != null) {
                        cs.setString(9, request.getAddress());
                    } else {
                        cs.setNull(9, Types.NVARCHAR);
                    }

                    if (request.getCity() != null) {
                        cs.setString(10, request.getCity());
                    } else {
                        cs.setNull(10, Types.NVARCHAR);
                    }

                    if (request.getDistrict() != null) {
                        cs.setString(11, request.getDistrict());
                    } else {
                        cs.setNull(11, Types.NVARCHAR);
                    }

                    if (request.getPostalCode() != null) {
                        cs.setString(12, request.getPostalCode());
                    } else {
                        cs.setNull(12, Types.VARCHAR);
                    }

                    if (request.getCustomerCode() != null) {
                        cs.setString(13, request.getCustomerCode());
                    } else {
                        cs.setNull(13, Types.VARCHAR);
                    }

                    if (request.getIsActive() != null) {
                        cs.setBoolean(14, request.getIsActive());
                    } else {
                        cs.setBoolean(14, true);
                    }

                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    Map<String, Object> data = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        @SuppressWarnings("unchecked")
                                        Map<String, Object> parsedData = objectMapper.readValue(dataJson, Map.class);
                                        data = parsedData;
                                    } catch (Exception e) {
                                        data = new LinkedHashMap<>();
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Cập nhật khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> delete(Long customerId) {
        return jdbcTemplate.execute("{call SP_Customers_Delete(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, customerId);

                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Xóa khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(null)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getAll() {
        return jdbcTemplate.execute("{call SP_Customers_GetAll()}",
                (CallableStatement cs) -> {
                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    Object data = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        data = objectMapper.readValue(dataJson, java.util.List.class);
                                    } catch (Exception e) {
                                        data = new java.util.ArrayList<>();
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Lấy danh sách khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getAllPaging(CustomersPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Customers_GetAllPaging(?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, request.getPageNumber());
                    cs.setInt(2, request.getPageSize());

                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    ResPageCommonApi<?> pageData = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        @SuppressWarnings("unchecked")
                                        ResPageCommonApi<?> parsedPageData = objectMapper.readValue(dataJson,
                                                ResPageCommonApi.class);
                                        pageData = parsedPageData;
                                    } catch (Exception e) {
                                        pageData = new ResPageCommonApi<>(new java.util.ArrayList<>(), 1,
                                                request.getPageSize(), 0);
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Lấy danh sách khách hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByStoreIdPaging(Integer storeId, CustomersPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Customers_GetByStoreIDPaging(?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, storeId);
                    cs.setInt(2, request.getPageNumber());
                    cs.setInt(3, request.getPageSize());

                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    ResPageCommonApi<?> pageData = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        @SuppressWarnings("unchecked")
                                        ResPageCommonApi<?> parsedPageData = objectMapper.readValue(dataJson,
                                                ResPageCommonApi.class);
                                        pageData = parsedPageData;
                                    } catch (Exception e) {
                                        pageData = new ResPageCommonApi<>(new java.util.ArrayList<>(), 1,
                                                request.getPageSize(), 0);
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Lấy danh sách khách hàng của cửa hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByID(Long customerId) {
        return jdbcTemplate.execute("{call SP_Customers_GetByID(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, customerId);

                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    Map<String, Object> data = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        @SuppressWarnings("unchecked")
                                        Map<String, Object> parsedData = objectMapper.readValue(dataJson, Map.class);
                                        data = parsedData;
                                    } catch (Exception e) {
                                        data = new LinkedHashMap<>();
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Lấy thông tin khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getTotal() {
        return jdbcTemplate.execute("{call SP_Customers_GetTotal()}",
                (CallableStatement cs) -> {
                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    Map<String, Object> data = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        @SuppressWarnings("unchecked")
                                        Map<String, Object> parsedData = objectMapper.readValue(dataJson, Map.class);
                                        data = parsedData;
                                    } catch (Exception e) {
                                        data = new LinkedHashMap<>();
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Lấy tổng số khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> search(CustomersSearchRequest request) {
        return jdbcTemplate.execute("{call SP_Customers_Search(?)}",
                (CallableStatement cs) -> {
                    cs.setString(1, request.getKeyword());

                    boolean hasResultSet = cs.execute();

                    Boolean success = false;
                    String message = null;
                    Object data = null;

                    if (hasResultSet) {
                        try (ResultSet rs = cs.getResultSet()) {
                            if (rs.next()) {
                                success = rs.getBoolean("Success");
                                message = rs.getString("Message");

                                String dataJson = rs.getString("Data");
                                if (dataJson != null && !dataJson.isEmpty()) {
                                    try {
                                        data = objectMapper.readValue(dataJson, java.util.List.class);
                                    } catch (Exception e) {
                                        data = new java.util.ArrayList<>();
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Tìm kiếm khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

}

