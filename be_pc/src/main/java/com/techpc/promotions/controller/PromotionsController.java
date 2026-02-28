package com.techpc.promotions.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.promotions.dto.request.PromotionsAddRequest;
import com.techpc.promotions.dto.request.PromotionsPagingRequest;
import com.techpc.promotions.dto.request.PromotionsSearchRequest;
import com.techpc.promotions.dto.request.PromotionsUpdateRequest;
import com.techpc.promotions.service.PromotionsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/promotions")
public class PromotionsController {

    private final PromotionsService promotionsService;

    public PromotionsController(PromotionsService promotionsService) {
        this.promotionsService = promotionsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo khuyến mãi
    public ResponseEntity<?> add(@RequestBody PromotionsAddRequest request) {
        ApiResponse<?> result = promotionsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật khuyến mãi
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody PromotionsUpdateRequest request) {
        request.setPromotionId(id);
        ApiResponse<?> result = promotionsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa khuyến mãi
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = promotionsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách khuyến mãi
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = promotionsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách khuyến mãi phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        PromotionsPagingRequest request = new PromotionsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = promotionsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem khuyến mãi theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        PromotionsPagingRequest request = new PromotionsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = promotionsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem chi tiết khuyến mãi
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = promotionsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số khuyến mãi
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = promotionsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tìm kiếm khuyến mãi
    public ResponseEntity<?> search(@RequestParam String keyword) {
        PromotionsSearchRequest request = new PromotionsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = promotionsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
