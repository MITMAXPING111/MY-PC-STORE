package com.techpc.orders.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.orders.dto.request.OrdersAddRequest;
import com.techpc.orders.dto.request.OrdersPagingRequest;
import com.techpc.orders.dto.request.OrdersSearchRequest;
import com.techpc.orders.dto.request.OrdersUpdateRequest;
import com.techpc.orders.service.OrdersService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/orders")
public class OrdersController {

    private final OrdersService ordersService;

    public OrdersController(OrdersService ordersService) {
        this.ordersService = ordersService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()") // Bất kỳ ai đã đăng nhập đều có thể tạo đơn hàng
    public ResponseEntity<?> add(@RequestBody OrdersAddRequest request) {
        ApiResponse<?> result = ordersService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được cập nhật đơn hàng
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody OrdersUpdateRequest request) {
        request.setOrderId(id);
        ApiResponse<?> result = ordersService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa đơn hàng
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = ordersService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tất cả đơn hàng
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = ordersService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        OrdersPagingRequest request = new OrdersPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = ordersService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem đơn hàng theo cửa
                                                             // hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        OrdersPagingRequest request = new OrdersPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = ordersService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @authorizationService.canAccessOrder(authentication.principal.id, authentication.principal.role, #id)")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = ordersService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số đơn hàng
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = ordersService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm đơn hàng
    public ResponseEntity<?> search(@RequestParam String keyword) {
        OrdersSearchRequest request = new OrdersSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = ordersService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
