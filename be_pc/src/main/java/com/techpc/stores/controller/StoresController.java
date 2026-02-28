package com.techpc.stores.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.stores.dto.request.StoresAddRequest;
import com.techpc.stores.dto.request.StoresPagingRequest;
import com.techpc.stores.dto.request.StoresSearchRequest;
import com.techpc.stores.dto.request.StoresUpdateRequest;
import com.techpc.stores.service.StoresService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/stores")
public class StoresController {

    private final StoresService storesService;

    public StoresController(StoresService storesService) {
        this.storesService = storesService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')") // Chỉ Admin mới được tạo cửa hàng mới
    public ResponseEntity<?> add(@RequestBody StoresAddRequest request) {
        ApiResponse<?> result = storesService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or (hasRole('MANAGER') and @storeSecurityService.canManageStore(authentication.principal.id, #id))") // Admin
                                                                                                                                         // toàn
                                                                                                                                         // quyền,
                                                                                                                                         // Manager
                                                                                                                                         // chỉ
                                                                                                                                         // cửa
                                                                                                                                         // hàng
                                                                                                                                         // của
                                                                                                                                         // mình
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody StoresUpdateRequest request) {
        request.setStoreId(id);
        ApiResponse<?> result = storesService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')") // Chỉ Admin mới được xóa cửa hàng
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = storesService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả mọi người đều có thể xem danh sách cửa hàng
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = storesService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả mọi người đều có thể xem danh sách cửa hàng phân trang
    public ResponseEntity<?> getAllPaging(
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        StoresPagingRequest request = new StoresPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = storesService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả mọi người đều có thể xem chi tiết cửa hàng
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = storesService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số cửa hàng
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = storesService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả mọi người đều có thể tìm kiếm cửa hàng
    public ResponseEntity<?> search(@RequestParam String keyword) {
        StoresSearchRequest request = new StoresSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = storesService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

}
