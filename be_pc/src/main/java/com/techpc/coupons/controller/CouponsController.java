package com.techpc.coupons.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.coupons.dto.request.CouponsAddRequest;
import com.techpc.coupons.dto.request.CouponsPagingRequest;
import com.techpc.coupons.dto.request.CouponsSearchRequest;
import com.techpc.coupons.dto.request.CouponsUpdateRequest;
import com.techpc.coupons.service.CouponsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/coupons")
public class CouponsController {

    private final CouponsService couponsService;

    public CouponsController(CouponsService couponsService) {
        this.couponsService = couponsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo coupon
    public ResponseEntity<?> add(@RequestBody CouponsAddRequest request) {
        ApiResponse<?> result = couponsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật thông tin coupon
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody CouponsUpdateRequest request) {
        request.setCouponId(id);
        ApiResponse<?> result = couponsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa coupon
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = couponsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF', 'CUSTOMER')") // Authenticated users có thể xem danh sách
                                                                         // coupon
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = couponsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF', 'CUSTOMER')") // Authenticated users có thể xem danh sách
                                                                         // coupon phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        CouponsPagingRequest request = new CouponsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = couponsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF', 'CUSTOMER')") // Authenticated users có thể xem danh sách
                                                                         // coupon theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        CouponsPagingRequest request = new CouponsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = couponsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF', 'CUSTOMER')") // Authenticated users có thể xem chi tiết
                                                                         // coupon
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = couponsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số coupon
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = couponsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF', 'CUSTOMER')") // Authenticated users có thể tìm kiếm coupon
    public ResponseEntity<?> search(@RequestParam String keyword) {
        CouponsSearchRequest request = new CouponsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = couponsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
