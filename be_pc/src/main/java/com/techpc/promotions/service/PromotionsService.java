package com.techpc.promotions.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.techpc.promotions.dto.request.PromotionsAddRequest;
import com.techpc.promotions.dto.request.PromotionsPagingRequest;
import com.techpc.promotions.dto.request.PromotionsSearchRequest;
import com.techpc.promotions.dto.request.PromotionsUpdateRequest;
import com.techpc.model.ApiResponse;
import com.techpc.model.ResPageCommonApi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class PromotionsService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    public ApiResponse<?> add(PromotionsAddRequest request) {
        return jdbcTemplate.execute("{call SP_Promotions_Insert(?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, request.getStoreId());
                    cs.setString(2, request.getPromotionName());
                    cs.setString(3, request.getPromotionCode());

                    if (request.getDescription() != null) {
                        cs.setString(4, request.getDescription());
                    } else {
                        cs.setNull(4, Types.NVARCHAR);
                    }

                    cs.setString(5, request.getDiscountType());
                    cs.setBigDecimal(6, request.getDiscountValue());

                    if (request.getMinimumOrderAmount() != null) {
                        cs.setBigDecimal(7, request.getMinimumOrderAmount());
                    } else {
                        cs.setNull(7, Types.DECIMAL);
                    }

                    if (request.getMaximumDiscount() != null) {
                        cs.setBigDecimal(8, request.getMaximumDiscount());
                    } else {
                        cs.setNull(8, Types.DECIMAL);
                    }

                    cs.setTimestamp(9, Timestamp.valueOf(request.getStartDate()));
                    cs.setTimestamp(10, Timestamp.valueOf(request.getEndDate()));

                    if (request.getMaxUsageCount() != null) {
                        cs.setInt(11, request.getMaxUsageCount());
                    } else {
                        cs.setNull(11, Types.INTEGER);
                    }

                    if (request.getIsActive() != null) {
                        cs.setBoolean(12, request.getIsActive());
                    } else {
                        cs.setBoolean(12, true);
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
                        message = "Thêm khuyến mãi thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 201 : 400)
                            .build();
                });
    }

    public ApiResponse<?> update(PromotionsUpdateRequest request) {
        return jdbcTemplate.execute("{call SP_Promotions_Update(?,?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, request.getPromotionId());
                    cs.setInt(2, request.getStoreId());
                    cs.setString(3, request.getPromotionName());
                    cs.setString(4, request.getPromotionCode());

                    if (request.getDescription() != null) {
                        cs.setString(5, request.getDescription());
                    } else {
                        cs.setNull(5, Types.NVARCHAR);
                    }

                    cs.setString(6, request.getDiscountType());
                    cs.setBigDecimal(7, request.getDiscountValue());

                    if (request.getMinimumOrderAmount() != null) {
                        cs.setBigDecimal(8, request.getMinimumOrderAmount());
                    } else {
                        cs.setNull(8, Types.DECIMAL);
                    }

                    if (request.getMaximumDiscount() != null) {
                        cs.setBigDecimal(9, request.getMaximumDiscount());
                    } else {
                        cs.setNull(9, Types.DECIMAL);
                    }

                    cs.setTimestamp(10, Timestamp.valueOf(request.getStartDate()));
                    cs.setTimestamp(11, Timestamp.valueOf(request.getEndDate()));

                    if (request.getMaxUsageCount() != null) {
                        cs.setInt(12, request.getMaxUsageCount());
                    } else {
                        cs.setNull(12, Types.INTEGER);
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
                        message = "Cập nhật khuyến mãi thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> delete(Integer promotionId) {
        return jdbcTemplate.execute("{call SP_Promotions_Delete(?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, promotionId);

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
                        message = "Xóa khuyến mãi thất bại.";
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
        return jdbcTemplate.execute("{call SP_Promotions_GetAll()}",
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
                        message = "Lấy danh sách khuyến mãi thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getAllPaging(PromotionsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Promotions_GetAllPaging(?,?)}",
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
                        message = "Lấy danh sách khuyến mãi phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByStoreIdPaging(Integer storeId, PromotionsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Promotions_GetByStoreIDPaging(?,?,?)}",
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
                        message = "Lấy danh sách khuyến mãi của cửa hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByID(Integer promotionId) {
        return jdbcTemplate.execute("{call SP_Promotions_GetByID(?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, promotionId);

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
                        message = "Lấy thông tin khuyến mãi thất bại.";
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
        return jdbcTemplate.execute("{call SP_Promotions_GetTotal()}",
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
                        message = "Lấy tổng số khuyến mãi thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> search(PromotionsSearchRequest request) {
        return jdbcTemplate.execute("{call SP_Promotions_Search(?)}",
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
                        message = "Tìm kiếm khuyến mãi thất bại.";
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
