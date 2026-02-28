package com.techpc.orderitems.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.orderitems.dto.request.OrderItemsAddRequest;
import com.techpc.orderitems.dto.request.OrderItemsPagingRequest;
import com.techpc.orderitems.dto.request.OrderItemsSearchRequest;
import com.techpc.orderitems.dto.request.OrderItemsUpdateRequest;
import com.techpc.orderitems.service.OrderItemsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/order-items")
public class OrderItemsController {

    private final OrderItemsService orderItemsService;

    public OrderItemsController(OrderItemsService orderItemsService) {
        this.orderItemsService = orderItemsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được thêm item
    public ResponseEntity<?> add(@RequestBody OrderItemsAddRequest request) {
        ApiResponse<?> result = orderItemsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được cập nhật item
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody OrderItemsUpdateRequest request) {
        request.setItemId(id);
        ApiResponse<?> result = orderItemsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa item
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = orderItemsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tất cả items
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = orderItemsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        OrderItemsPagingRequest request = new OrderItemsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = orderItemsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @authorizationService.canAccessOrderItem(authentication.principal.id, #id)")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = orderItemsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/order/{orderId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @authorizationService.canAccessOrder(authentication.principal.id, authentication.principal.role, #orderId)")
    public ResponseEntity<?> getByOrderID(@PathVariable Long orderId) {
        ApiResponse<?> result = orderItemsService.getByOrderID(orderId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số items
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = orderItemsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm items
    public ResponseEntity<?> search(@RequestParam String keyword) {
        OrderItemsSearchRequest request = new OrderItemsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = orderItemsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
