package com.techpc.reviews.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.techpc.reviews.dto.request.ReviewsAddRequest;
import com.techpc.reviews.dto.request.ReviewsPagingRequest;
import com.techpc.reviews.dto.request.ReviewsUpdateRequest;
import com.techpc.reviews.dto.request.ReviewsSearchRequest;
import com.techpc.model.ApiResponse;
import com.techpc.model.ResPageCommonApi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class ReviewsService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    public ApiResponse<?> add(ReviewsAddRequest request) {
        return jdbcTemplate.execute("{call SP_Reviews_Insert(?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, request.getStoreId());
                    cs.setLong(2, request.getProductId());
                    cs.setLong(3, request.getCustomerId());

                    if (request.getOrderId() != null) {
                        cs.setLong(4, request.getOrderId());
                    } else {
                        cs.setNull(4, Types.BIGINT);
                    }

                    cs.setInt(5, request.getRating());

                    if (request.getTitle() != null) {
                        cs.setString(6, request.getTitle());
                    } else {
                        cs.setNull(6, Types.NVARCHAR);
                    }

                    if (request.getContent() != null) {
                        cs.setString(7, request.getContent());
                    } else {
                        cs.setNull(7, Types.NVARCHAR);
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
                        message = "Thêm đánh giá thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 201 : 400)
                            .build();
                });
    }

    public ApiResponse<?> delete(Long reviewId) {
        return jdbcTemplate.execute("{call SP_Reviews_Delete(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, reviewId);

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
                        message = "Xóa đánh giá thất bại.";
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
        return jdbcTemplate.execute("{call SP_Reviews_GetAll()}",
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
                        message = "Lấy danh sách đánh giá thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getAllPaging(ReviewsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Reviews_GetAllPaging(?,?)}",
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
                        message = "Lấy danh sách đánh giá phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByID(Long reviewId) {
        return jdbcTemplate.execute("{call SP_Reviews_GetByID(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, reviewId);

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
                        message = "Lấy thông tin đánh giá thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByCustomerID(Long customerId) {
        return jdbcTemplate.execute("{call SP_Reviews_GetByCustomerID(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, customerId);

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
                        message = "Lấy danh sách đánh giá của khách hàng thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByCustomerIDPaging(Long customerId, ReviewsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Reviews_GetByCustomerIDPaging(?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, customerId);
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
                        message = "Lấy danh sách đánh giá của khách hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByProductID(Long productId) {
        return jdbcTemplate.execute("{call SP_Reviews_GetByProductID(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, productId);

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
                        message = "Lấy danh sách đánh giá của sản phẩm thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByProductIDPaging(Long productId, ReviewsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Reviews_GetByProductIDPaging(?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, productId);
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
                        message = "Lấy danh sách đánh giá của sản phẩm phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByStoreIDPaging(Integer storeId, ReviewsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Reviews_GetByStoreIDPaging(?,?,?)}",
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
                        message = "Lấy danh sách đánh giá của cửa hàng phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getTotal() {
        return jdbcTemplate.execute("{call SP_Reviews_GetTotal()}",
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
                        message = "Lấy tổng số đánh giá thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> search(ReviewsSearchRequest request) {
        return jdbcTemplate.execute("{call SP_Reviews_Search(?)}",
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
                        message = "Tìm kiếm đánh giá thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> update(ReviewsUpdateRequest request) {
        return jdbcTemplate.execute("{call SP_Reviews_Update(?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, request.getReviewId());
                    cs.setInt(2, request.getRating());

                    if (request.getTitle() != null) {
                        cs.setString(3, request.getTitle());
                    } else {
                        cs.setNull(3, Types.NVARCHAR);
                    }

                    if (request.getContent() != null) {
                        cs.setString(4, request.getContent());
                    } else {
                        cs.setNull(4, Types.NVARCHAR);
                    }

                    if (request.getIsApproved() != null) {
                        cs.setBoolean(5, request.getIsApproved());
                    } else {
                        cs.setBoolean(5, false);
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
                        message = "Cập nhật đánh giá thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    /**
     * Kiểm tra xem user có sở hữu review hay không
     * 
     * @param reviewId ID của review
     * @param userId   ID của user (customer)
     * @return true nếu user là chủ sở hữu của review
     */
    public boolean isOwner(Long reviewId, Long userId) {
        try {
            String sql = "SELECT COUNT(*) FROM Reviews WHERE ReviewID = ? AND CustomerID = ?";
            Integer count = jdbcTemplate.queryForObject(sql, Integer.class, reviewId, userId);
            return count != null && count > 0;
        } catch (Exception e) {
            return false;
        }
    }

}
