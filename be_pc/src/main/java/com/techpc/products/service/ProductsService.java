package com.techpc.products.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.techpc.products.dto.request.ProductsAddRequest;
import com.techpc.products.dto.request.ProductsListPagingRequest;
import com.techpc.products.dto.request.ProductsPagingRequest;
import com.techpc.products.dto.request.ProductsSearchRequest;
import com.techpc.products.dto.request.ProductsUpdateRequest;
import com.techpc.utils.SlugUtil;
import com.techpc.model.ApiResponse;
import com.techpc.model.ResPageCommonApi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class ProductsService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    public ApiResponse<?> add(ProductsAddRequest request) {
        return jdbcTemplate.execute("{call dbo.SP_Products_Insert(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    // Generate slug automatically from productName
                    String slug = SlugUtil.generateSlug(request.getProductName());

                    cs.setInt(1, request.getStoreId());
                    cs.setInt(2, request.getCategoryId());

                    if (request.getBrandId() != null) {
                        cs.setInt(3, request.getBrandId());
                    } else {
                        cs.setNull(3, Types.INTEGER);
                    }

                    cs.setString(4, request.getProductName());
                    cs.setString(5, request.getProductCode());
                    cs.setString(6, slug);

                    if (request.getDescription() != null) {
                        cs.setString(7, request.getDescription());
                    } else {
                        cs.setNull(7, Types.NVARCHAR);
                    }

                    String specificationsJson = request.getSpecificationsAsJson();
                    if (specificationsJson != null) {
                        cs.setString(8, specificationsJson);
                    } else {
                        cs.setNull(8, Types.NVARCHAR);
                    }

                    cs.setBigDecimal(9, request.getPrice());

                    if (request.getDiscountPrice() != null) {
                        cs.setBigDecimal(10, request.getDiscountPrice());
                    } else {
                        cs.setNull(10, Types.DECIMAL);
                    }

                    cs.setInt(11, request.getQuantity() != null ? request.getQuantity() : 0);

                    if (request.getSku() != null) {
                        cs.setString(12, request.getSku());
                    } else {
                        cs.setNull(12, Types.VARCHAR);
                    }

                    if (request.getFeaturedImage() != null) {
                        cs.setString(13, request.getFeaturedImage());
                    } else {
                        cs.setNull(13, Types.VARCHAR);
                    }

                    if (request.getViewCount() != null) {
                        cs.setInt(14, request.getViewCount());
                    } else {
                        cs.setNull(14, Types.INTEGER);
                    }

                    if (request.getSalesCount() != null) {
                        cs.setInt(15, request.getSalesCount());
                    } else {
                        cs.setNull(15, Types.INTEGER);
                    }

                    if (request.getRating() != null) {
                        cs.setBigDecimal(16, request.getRating());
                    } else {
                        cs.setNull(16, Types.DECIMAL);
                    }

                    if (request.getIsActive() != null) {
                        cs.setBoolean(17, request.getIsActive());
                    } else {
                        cs.setBoolean(17, true);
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
                        message = "Thêm sản phẩm thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 201 : 400)
                            .build();
                });
    }

    public ApiResponse<?> update(ProductsUpdateRequest request) {
        return jdbcTemplate.execute("{call SP_Products_Update(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    // Generate slug automatically from productName
                    String slug = SlugUtil.generateSlug(request.getProductName());

                    cs.setLong(1, request.getProductId());
                    cs.setInt(2, request.getStoreId());
                    cs.setInt(3, request.getCategoryId());

                    if (request.getBrandId() != null) {
                        cs.setInt(4, request.getBrandId());
                    } else {
                        cs.setNull(4, Types.INTEGER);
                    }

                    cs.setString(5, request.getProductName());
                    cs.setString(6, request.getProductCode());
                    cs.setString(7, slug);

                    if (request.getDescription() != null) {
                        cs.setString(8, request.getDescription());
                    } else {
                        cs.setNull(8, Types.NVARCHAR);
                    }

                    String specificationsJson = request.getSpecificationsAsJson();
                    if (specificationsJson != null) {
                        cs.setString(9, specificationsJson);
                    } else {
                        cs.setNull(9, Types.NVARCHAR);
                    }

                    cs.setBigDecimal(10, request.getPrice());

                    if (request.getDiscountPrice() != null) {
                        cs.setBigDecimal(11, request.getDiscountPrice());
                    } else {
                        cs.setNull(11, Types.DECIMAL);
                    }

                    cs.setInt(12, request.getQuantity() != null ? request.getQuantity() : 0);

                    if (request.getSku() != null) {
                        cs.setString(13, request.getSku());
                    } else {
                        cs.setNull(13, Types.VARCHAR);
                    }

                    if (request.getFeaturedImage() != null) {
                        cs.setString(14, request.getFeaturedImage());
                    } else {
                        cs.setNull(14, Types.VARCHAR);
                    }

                    if (request.getViewCount() != null) {
                        cs.setInt(15, request.getViewCount());
                    } else {
                        cs.setNull(15, Types.INTEGER);
                    }

                    if (request.getSalesCount() != null) {
                        cs.setInt(16, request.getSalesCount());
                    } else {
                        cs.setNull(16, Types.INTEGER);
                    }

                    if (request.getRating() != null) {
                        cs.setBigDecimal(17, request.getRating());
                    } else {
                        cs.setNull(17, Types.DECIMAL);
                    }

                    if (request.getIsActive() != null) {
                        cs.setBoolean(18, request.getIsActive());
                    } else {
                        cs.setBoolean(18, true);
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
                        message = "Cập nhật sản phẩm thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> delete(Long productId) {
        return jdbcTemplate.execute("{call SP_Products_Delete(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, productId);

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
                        message = "Xóa sản phẩm thất bại.";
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
        return jdbcTemplate.execute("{call SP_Products_GetAll()}",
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
                        message = "Lấy danh sách sản phẩm thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getAllPaging(ProductsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Products_GetAllPaging(?,?)}",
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
                        message = "Lấy danh sách sản phẩm phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByCategoryIdPaging(Integer categoryId, ProductsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Products_GetByCategoryIDPaging(?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setInt(1, categoryId);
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
                        message = "Lấy danh sách sản phẩm theo danh mục phân trang thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByID(Long productId) {
        return jdbcTemplate.execute("{call SP_Products_GetByID(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, productId);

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
                        message = "Lấy thông tin sản phẩm thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getByStoreIdPaging(Integer storeId, ProductsPagingRequest request) {
        return jdbcTemplate.execute("{call SP_Products_GetByStoreIDPaging(?,?,?)}",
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
                        message = "Lấy danh sách sản phẩm của cửa hàng phân trang thất bại.";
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
        return jdbcTemplate.execute("{call SP_Products_GetTotal()}",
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
                        message = "Lấy tổng số sản phẩm thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> search(ProductsSearchRequest request) {
        return jdbcTemplate.execute("{call SP_Products_Search(?)}",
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
                        message = "Tìm kiếm sản phẩm thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getFeatured(Integer storeId, Integer topN, Boolean onlyInStock) {
        return jdbcTemplate.execute("{call SP_Products_GetFeatured(?,?,?)}",
                (CallableStatement cs) -> {
                    if (storeId != null) {
                        cs.setInt(1, storeId);
                    } else {
                        cs.setNull(1, Types.INTEGER);
                    }

                    cs.setInt(2, topN != null ? topN : 8);
                    cs.setBoolean(3, onlyInStock != null ? onlyInStock : false);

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
                        message = "Lấy danh sách sản phẩm nổi bật thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getNewArrivals(Integer storeId, Integer topN, Boolean onlyInStock) {
        return jdbcTemplate.execute("{call SP_Products_GetNewArrivals(?,?,?)}",
                (CallableStatement cs) -> {
                    if (storeId != null) {
                        cs.setInt(1, storeId);
                    } else {
                        cs.setNull(1, Types.INTEGER);
                    }

                    cs.setInt(2, topN != null ? topN : 8);
                    cs.setBoolean(3, onlyInStock != null ? onlyInStock : false);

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
                        message = "Lấy danh sách sản phẩm mới nhất thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getRelated(Long productId, Integer topN, Boolean onlyInStock) {
        return jdbcTemplate.execute("{call SP_Products_GetRelated(?,?,?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, productId);
                    cs.setInt(2, topN != null ? topN : 8);
                    cs.setBoolean(3, onlyInStock != null ? onlyInStock : false);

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
                        message = "Lấy danh sách sản phẩm liên quan thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getTopSelling(Integer storeId, Integer categoryId, Integer topN, Boolean onlyInStock) {
        return jdbcTemplate.execute("{call SP_Products_GetTopSelling(?,?,?,?)}",
                (CallableStatement cs) -> {
                    if (storeId != null) {
                        cs.setInt(1, storeId);
                    } else {
                        cs.setNull(1, Types.INTEGER);
                    }

                    if (categoryId != null) {
                        cs.setInt(2, categoryId);
                    } else {
                        cs.setNull(2, Types.INTEGER);
                    }

                    cs.setInt(3, topN != null ? topN : 8);
                    cs.setBoolean(4, onlyInStock != null ? onlyInStock : false);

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
                        message = "Lấy danh sách sản phẩm bán chạy thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> getFlashSale(Integer storeId, Integer topN, Boolean onlyInStock) {
        return jdbcTemplate.execute("{call SP_Products_GetFlashSale(?,?,?)}",
                (CallableStatement cs) -> {
                    if (storeId != null) {
                        cs.setInt(1, storeId);
                    } else {
                        cs.setNull(1, Types.INTEGER);
                    }

                    cs.setInt(2, topN != null ? topN : 8);
                    cs.setBoolean(3, onlyInStock != null ? onlyInStock : false);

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
                        message = "Lấy danh sách sản phẩm flash sale thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> incrementView(Long productId) {
        return jdbcTemplate.execute("{call SP_Products_IncrementView(?)}",
                (CallableStatement cs) -> {
                    cs.setLong(1, productId);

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
                        message = "Tăng lượt xem thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(data)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

    public ApiResponse<?> listPaging(ProductsListPagingRequest request) {
        return jdbcTemplate.execute(
                "{call SP_Products_ListPaging(?,?,?,?,?,?,?,?,?,?,?,?)}",
                (CallableStatement cs) -> {
                    if (request.getStoreId() != null) {
                        cs.setInt(1, request.getStoreId());
                    } else {
                        cs.setNull(1, Types.INTEGER);
                    }

                    if (request.getCategoryId() != null) {
                        cs.setInt(2, request.getCategoryId());
                    } else {
                        cs.setNull(2, Types.INTEGER);
                    }

                    cs.setBoolean(3, request.getIncludeChildren() != null ? request.getIncludeChildren() : true);

                    if (request.getBrandId() != null) {
                        cs.setInt(4, request.getBrandId());
                    } else {
                        cs.setNull(4, Types.INTEGER);
                    }

                    if (request.getKeyword() != null) {
                        cs.setString(5, request.getKeyword());
                    } else {
                        cs.setNull(5, Types.NVARCHAR);
                    }

                    if (request.getPriceMin() != null) {
                        cs.setBigDecimal(6, request.getPriceMin());
                    } else {
                        cs.setNull(6, Types.DECIMAL);
                    }

                    if (request.getPriceMax() != null) {
                        cs.setBigDecimal(7, request.getPriceMax());
                    } else {
                        cs.setNull(7, Types.DECIMAL);
                    }

                    cs.setBoolean(8, request.getOnlyInStock() != null ? request.getOnlyInStock() : false);
                    if (request.getIsActive() != null) {
                        cs.setBoolean(9, request.getIsActive());
                    } else {
                        cs.setNull(9, java.sql.Types.BIT);
                    }
                    cs.setInt(10, request.getSort() != null ? request.getSort() : 0);
                    cs.setInt(11, request.getPageNumber() != null ? request.getPageNumber() : 1);
                    cs.setInt(12, request.getPageSize() != null ? request.getPageSize() : 12);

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
                                                request.getPageSize() != null ? request.getPageSize() : 12, 0);
                                    }
                                }
                            }
                        }
                    }

                    if (message == null || message.isEmpty()) {
                        message = "Lấy danh sách sản phẩm (lọc + sắp xếp) thất bại.";
                    }

                    return ApiResponse.builder()
                            .success(success)
                            .data(pageData)
                            .message(message)
                            .statusCode(success ? 200 : 400)
                            .build();
                });
    }

}
