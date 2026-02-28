package com.techpc.orders.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.techpc.orders.dto.request.OrdersAddRequest;
import com.techpc.orders.dto.request.OrdersPagingRequest;
import com.techpc.orders.dto.request.OrdersSearchRequest;
import com.techpc.orders.dto.request.OrdersUpdateRequest;

import com.techpc.model.ApiResponse;
import com.techpc.model.ResPageCommonApi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class OrdersService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    public ApiResponse<?> add(OrdersAddRequest request) {
        return jdbcTemplate.execute("{call SP_Orders_Insert(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, request.getStoreId());
                    cs.setLong(2, request.getCustomerId());
                    cs.setString(3, request.getOrderCode());

                    if (request.getShippingAddress() != null) {
                        cs.setString(4, request.getShippingAddress());
                    } else {
                        cs.setNull(4, Types.NVARCHAR);
                    }

                    if (request.getShippingCity() != null) {
                        cs.setString(5, request.getShippingCity());
                    } else {
                        cs.setNull(5, Types.NVARCHAR);
                    }

                    if (request.getShippingDistrict() != null) {
                        cs.setString(6, request.getShippingDistrict());
                    } else {
                        cs.setNull(6, Types.NVARCHAR);
                    }

                    if (request.getShippingPostalCode() != null) {
                        cs.setString(7, request.getShippingPostalCode());
                    } else {
                        cs.setNull(7, Types.VARCHAR);
                    }

                    cs.setBigDecimal(8, request.getSubTotal());

                    if (request.getShippingFee() != null) {
                        cs.setBigDecimal(9, request.getShippingFee());
                    } else {
                        cs.setBigDecimal(9, java.math.BigDecimal.ZERO);
                    }

                    if (request.getDiscountAmount() != null) {
                        cs.setBigDecimal(10, request.getDiscountAmount());
                    } else {
                        cs.setBigDecimal(10, java.math.BigDecimal.ZERO);
                    }

                    cs.setBigDecimal(11, request.getTotalAmount());

                    if (request.getPaymentMethod() != null) {
                        cs.setString(12, request.getPaymentMethod());
                    } else {
                        cs.setNull(12, Types.NVARCHAR);
                    }

                    if (request.getPaymentStatus() != null) {
                        cs.setString(13, request.getPaymentStatus());
                    } else {
                        cs.setString(13, "Pending");
                    }

                    if (request.getOrderStatus() != null) {
                        cs.setString(14, request.getOrderStatus());
                    } else {
                        cs.setString(14, "Pending");
                    }

                    if (request.getIsActive() != null) {
                        cs.setBoolean(15, request.getIsActive());
                    } else {
                        cs.setBoolean(15, true);
                    }

                    if (request.getNotes() != null) {
                        cs.setString(16, request.getNotes());
                    } else {
                        cs.setNull(16, Types.NVARCHAR);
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
                        message = "Thêm đơn hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 201 : 400)
                            .build();

                });
    }

    public ApiResponse<?> update(OrdersUpdateRequest request) {
        return jdbcTemplate.execute("{call SP_Orders_Update(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, request.getOrderId());
                    cs.setInt(2, request.getStoreId());
                    cs.setLong(3, request.getCustomerId());
                    cs.setString(4, request.getOrderCode());

                    if (request.getShippingAddress() != null) {
                        cs.setString(5, request.getShippingAddress());
                    } else {
                        cs.setNull(5, Types.NVARCHAR);
                    }

                    if (request.getShippingCity() != null) {
                        cs.setString(6, request.getShippingCity());
                    } else {
                        cs.setNull(6, Types.NVARCHAR);
                    }

                    if (request.getShippingDistrict() != null) {
                        cs.setString(7, request.getShippingDistrict());
                    } else {
                        cs.setNull(7, Types.NVARCHAR);
                    }

                    if (request.getShippingPostalCode() != null) {
                        cs.setString(8, request.getShippingPostalCode());
                    } else {
                        cs.setNull(8, Types.VARCHAR);
                    }

                    cs.setBigDecimal(9, request.getSubTotal());

                    if (request.getShippingFee() != null) {
                        cs.setBigDecimal(10, request.getShippingFee());
                    } else {
                        cs.setBigDecimal(10, java.math.BigDecimal.ZERO);
                    }

                    if (request.getDiscountAmount() != null) {
                        cs.setBigDecimal(11, request.getDiscountAmount());
                    } else {
                        cs.setBigDecimal(11, java.math.BigDecimal.ZERO);
                    }

                    cs.setBigDecimal(12, request.getTotalAmount());

                    if (request.getPaymentMethod() != null) {
                        cs.setString(13, request.getPaymentMethod());
                    } else {
                        cs.setNull(13, Types.NVARCHAR);
                    }

                    if (request.getPaymentStatus() != null) {
                        cs.setString(14, request.getPaymentStatus());
                    } else {
                        cs.setString(14, "Pending");
                    }

                    if (request.getOrderStatus() != null) {
                        cs.setString(15, request.getOrderStatus());
                    } else {
                        cs.setString(15, "Pending");
                    }

                    if (request.getIsActive() != null) {
                        cs.setBoolean(16, request.getIsActive());
                    } else {
                        cs.setBoolean(16, true);
                    }

                    if (request.getNotes() != null) {
                        cs.setString(17, request.getNotes());
                    } else {
                        cs.setNull(17, Types.NVARCHAR);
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
                        message = "Cập nhật đơn hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> delete(Long orderId) {
        return jdbcTemplate.execute("{call SP_Orders_Delete(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, orderId);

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
                        message = "Xóa đơn hàng thất bại.";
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
        return jdbcTemplate.execute("{call SP_Orders_GetAll()}",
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
                        message = "Lấy danh sách đơn hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getAllPaging(OrdersPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Orders_GetAllPaging(?,?)}",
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
                        message = "Lấy danh sách đơn hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByStoreIdPaging(Integer storeId, OrdersPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Orders_GetByStoreIDPaging(?,?,?)}",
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
                        message = "Lấy danh sách đơn hàng của cửa hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByID(Long orderId) {
        return jdbcTemplate.execute("{call SP_Orders_GetByID(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, orderId);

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
                        message = "Lấy thông tin đơn hàng thất bại.";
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
        return jdbcTemplate.execute("{call SP_Orders_GetTotal()}",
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
                        message = "Lấy tổng số đơn hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> search(OrdersSearchRequest request) {
        return jdbcTemplate.execute("{call SP_Orders_Search(?)}",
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
                        message = "Tìm kiếm đơn hàng thất bại.";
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
