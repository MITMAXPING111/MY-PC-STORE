package com.techpc.customers.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.customers.dto.request.CustomersAddRequest;
import com.techpc.customers.dto.request.CustomersPagingRequest;
import com.techpc.customers.dto.request.CustomersSearchRequest;
import com.techpc.customers.dto.request.CustomersUpdateRequest;
import com.techpc.customers.service.CustomersService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/customers")
public class CustomersController {

    private final CustomersService customersService;

    public CustomersController(CustomersService customersService) {
        this.customersService = customersService;
    }

    @PostMapping
    // Public endpoint - Đăng ký khách hàng không cần authentication
    public ResponseEntity<?> add(@RequestBody CustomersAddRequest request) {
        ApiResponse<?> result = customersService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or (hasRole('STAFF') and @authorizationService.belongsToStore(authentication.principal.id, #request.storeId)) or (hasRole('CUSTOMER') and #id == authentication.principal.id)")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody CustomersUpdateRequest request) {
        request.setCustomerId(id);
        ApiResponse<?> result = customersService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or (hasRole('STAFF') and @authorizationService.belongsToStore(authentication.principal.id, @customersService.getStoreIdByCustomerId(#id)))")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = customersService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách khách
                                                             // hàng
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = customersService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách khách
                                                             // hàng phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        CustomersPagingRequest request = new CustomersPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = customersService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách khách
                                                             // hàng theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        CustomersPagingRequest request = new CustomersPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = customersService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or (hasRole('CUSTOMER') and #id == authentication.principal.id)")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = customersService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số khách hàng
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = customersService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm khách hàng
    public ResponseEntity<?> search(@RequestParam String keyword) {
        CustomersSearchRequest request = new CustomersSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = customersService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
