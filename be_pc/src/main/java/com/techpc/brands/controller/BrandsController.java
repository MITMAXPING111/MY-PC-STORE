package com.techpc.brands.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.brands.dto.request.BrandsAddRequest;
import com.techpc.brands.dto.request.BrandsPagingRequest;
import com.techpc.brands.dto.request.BrandsSearchRequest;
import com.techpc.brands.dto.request.BrandsUpdateRequest;
import com.techpc.brands.service.BrandsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/brands")
public class BrandsController {

    private final BrandsService brandsService;

    public BrandsController(BrandsService brandsService) {
        this.brandsService = brandsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo thương hiệu
    public ResponseEntity<?> add(@RequestBody BrandsAddRequest request) {
        ApiResponse<?> result = brandsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật thông tin thương hiệu
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody BrandsUpdateRequest request) {
        request.setBrandId(id);
        ApiResponse<?> result = brandsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa thương hiệu
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = brandsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách thương hiệu
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = brandsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách thương hiệu phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        BrandsPagingRequest request = new BrandsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = brandsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách thương hiệu theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        BrandsPagingRequest request = new BrandsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = brandsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem chi tiết thương hiệu
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = brandsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số thương hiệu
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = brandsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tìm kiếm thương hiệu
    public ResponseEntity<?> search(@RequestParam String keyword) {
        BrandsSearchRequest request = new BrandsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = brandsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
