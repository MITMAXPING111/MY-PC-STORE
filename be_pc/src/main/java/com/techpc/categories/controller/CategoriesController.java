package com.techpc.categories.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.categories.dto.request.CategoriesAddRequest;
import com.techpc.categories.dto.request.CategoriesPagingRequest;
import com.techpc.categories.dto.request.CategoriesSearchRequest;
import com.techpc.categories.dto.request.CategoriesUpdateRequest;
import com.techpc.categories.service.CategoriesService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/categories")
public class CategoriesController {

    private final CategoriesService categoriesService;

    public CategoriesController(CategoriesService categoriesService) {
        this.categoriesService = categoriesService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo danh mục
    public ResponseEntity<?> add(@RequestBody CategoriesAddRequest request) {
        ApiResponse<?> result = categoriesService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật thông tin danh mục
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody CategoriesUpdateRequest request) {
        request.setCategoryId(id);
        ApiResponse<?> result = categoriesService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa danh mục
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = categoriesService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách danh mục
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = categoriesService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách danh mục phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        CategoriesPagingRequest request = new CategoriesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = categoriesService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách danh mục theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        CategoriesPagingRequest request = new CategoriesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = categoriesService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem chi tiết danh mục
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = categoriesService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số danh mục
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = categoriesService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tìm kiếm danh mục
    public ResponseEntity<?> search(@RequestParam String keyword) {
        CategoriesSearchRequest request = new CategoriesSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = categoriesService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
