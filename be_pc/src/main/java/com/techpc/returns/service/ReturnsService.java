package com.techpc.returns.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.techpc.returns.dto.request.ReturnsAddRequest;
import com.techpc.returns.dto.request.ReturnsPagingRequest;
import com.techpc.returns.dto.request.ReturnsSearchRequest;
import com.techpc.returns.dto.request.ReturnsUpdateRequest;
import com.techpc.model.ApiResponse;
import com.techpc.model.ResPageCommonApi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class ReturnsService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    public ApiResponse<?> add(ReturnsAddRequest request) {
        return jdbcTemplate.execute("{call SP_Returns_Insert(?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, request.getStoreId());
                    cs.setLong(2, request.getOrderId());

                    if (request.getReason() != null) {
                        cs.setString(3, request.getReason());
                    } else {
                        cs.setNull(3, Types.NVARCHAR);
                    }

                    if (request.getStatus() != null) {
                        cs.setString(4, request.getStatus());
                    } else {
                        cs.setString(4, "Pending");
                    }

                    if (request.getRefundAmount() != null) {
                        cs.setBigDecimal(5, request.getRefundAmount());
                    } else {
                        cs.setNull(5, Types.DECIMAL);
                    }

                    if (request.getNotes() != null) {
                        cs.setString(6, request.getNotes());
                    } else {
                        cs.setNull(6, Types.NVARCHAR);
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
                        message = "Thêm yêu cầu trả hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 201 : 400)
                            .build();
                });
    }

    public ApiResponse<?> update(ReturnsUpdateRequest request) {
        return jdbcTemplate.execute("{call SP_Returns_Update(?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, request.getReturnId());

                    if (request.getReason() != null) {
                        cs.setString(2, request.getReason());
                    } else {
                        cs.setNull(2, Types.NVARCHAR);
                    }

                    cs.setString(3, request.getStatus());

                    if (request.getApprovedDate() != null) {
                        cs.setTimestamp(4, Timestamp.valueOf(request.getApprovedDate()));
                    } else {
                        cs.setNull(4, Types.TIMESTAMP);
                    }

                    if (request.getRefundAmount() != null) {
                        cs.setBigDecimal(5, request.getRefundAmount());
                    } else {
                        cs.setNull(5, Types.DECIMAL);
                    }

                    if (request.getNotes() != null) {
                        cs.setString(6, request.getNotes());
                    } else {
                        cs.setNull(6, Types.NVARCHAR);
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
                        message = "Cập nhật yêu cầu trả hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> delete(Long returnId) {
        return jdbcTemplate.execute("{call SP_Returns_Delete(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, returnId);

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
                        message = "Xóa yêu cầu trả hàng thất bại.";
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
        return jdbcTemplate.execute("{call SP_Returns_GetAll()}",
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
                        message = "Lấy danh sách yêu cầu trả hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getAllPaging(ReturnsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Returns_GetAllPaging(?,?)}",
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
                        message = "Lấy danh sách yêu cầu trả hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByStoreIdPaging(Integer storeId, ReturnsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Returns_GetByStoreIDPaging(?,?,?)}",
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
                        message = "Lấy danh sách yêu cầu trả hàng của cửa hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByID(Long returnId) {
        return jdbcTemplate.execute("{call SP_Returns_GetByID(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, returnId);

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
                        message = "Lấy thông tin yêu cầu trả hàng thất bại.";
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
        return jdbcTemplate.execute("{call SP_Returns_GetTotal()}",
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
                        message = "Lấy tổng số yêu cầu trả hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> search(ReturnsSearchRequest request) {
        return jdbcTemplate.execute("{call SP_Returns_Search(?)}",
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
                        message = "Tìm kiếm yêu cầu trả hàng thất bại.";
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

