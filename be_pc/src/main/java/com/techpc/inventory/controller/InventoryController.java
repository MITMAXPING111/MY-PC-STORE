package com.techpc.inventory.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.inventory.dto.request.InventoryAddRequest;
import com.techpc.inventory.dto.request.InventoryPagingRequest;
import com.techpc.inventory.dto.request.InventorySearchRequest;
import com.techpc.inventory.dto.request.InventoryUpdateRequest;
import com.techpc.inventory.service.InventoryService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/inventory")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được thêm mới tồn kho
    public ResponseEntity<?> add(@RequestBody InventoryAddRequest request) {
        ApiResponse<?> result = inventoryService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật tồn kho
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody InventoryUpdateRequest request) {
        request.setInventoryId(id);
        ApiResponse<?> result = inventoryService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa tồn kho
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = inventoryService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Admin/Manager/Staff có thể xem tất cả tồn kho
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = inventoryService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Admin/Manager/Staff có thể xem danh sách tồn kho phân
                                                             // trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        InventoryPagingRequest request = new InventoryPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = inventoryService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Admin/Manager/Staff có thể xem tồn kho theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        InventoryPagingRequest request = new InventoryPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = inventoryService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Admin/Manager/Staff có thể xem chi tiết tồn kho
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = inventoryService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Admin/Manager/Staff có thể xem tổng số lượng tồn kho
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = inventoryService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Admin/Manager/Staff có thể tìm kiếm tồn kho
    public ResponseEntity<?> search(@RequestParam String keyword) {
        InventorySearchRequest request = new InventorySearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = inventoryService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
