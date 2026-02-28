package com.techpc.returns.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.returns.dto.request.ReturnItemsAddRequest;
import com.techpc.returns.dto.request.ReturnItemsPagingRequest;
import com.techpc.returns.dto.request.ReturnItemsSearchRequest;
import com.techpc.returns.dto.request.ReturnItemsUpdateRequest;
import com.techpc.returns.service.ReturnItemsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/return-items")
public class ReturnItemsController {

    private final ReturnItemsService returnItemsService;

    public ReturnItemsController(ReturnItemsService returnItemsService) {
        this.returnItemsService = returnItemsService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()") // Tất cả authenticated users đều có thể tạo chi tiết yêu cầu trả hàng
    public ResponseEntity<?> add(@RequestBody ReturnItemsAddRequest request) {
        ApiResponse<?> result = returnItemsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được cập nhật chi tiết yêu
                                                             // cầu trả hàng
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ReturnItemsUpdateRequest request) {
        request.setReturnItemId(id);
        ApiResponse<?> result = returnItemsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa chi tiết yêu cầu trả hàng
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = returnItemsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách chi tiết
                                                             // yêu cầu trả hàng
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = returnItemsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách chi tiết
                                                             // yêu cầu trả hàng phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReturnItemsPagingRequest request = new ReturnItemsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = returnItemsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/return/{returnId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @returnSecurityService.canViewReturnItem(authentication, #returnId)") // Admin/Manager/Staff
                                                                                                                                    // xem
                                                                                                                                    // được
                                                                                                                                    // tất
                                                                                                                                    // cả,
                                                                                                                                    // Customer
                                                                                                                                    // chỉ
                                                                                                                                    // xem
                                                                                                                                    // được
                                                                                                                                    // của
                                                                                                                                    // yêu
                                                                                                                                    // cầu
                                                                                                                                    // trả
                                                                                                                                    // hàng
                                                                                                                                    // mình
    public ResponseEntity<?> getByReturnIdPaging(@PathVariable Long returnId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReturnItemsPagingRequest request = new ReturnItemsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = returnItemsService.getByReturnIdPaging(returnId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @returnSecurityService.canViewReturnItem(authentication, #id)") // Admin/Manager/Staff
                                                                                                                              // xem
                                                                                                                              // được
                                                                                                                              // tất
                                                                                                                              // cả,
                                                                                                                              // Customer
                                                                                                                              // chỉ
                                                                                                                              // xem
                                                                                                                              // được
                                                                                                                              // của
                                                                                                                              // yêu
                                                                                                                              // cầu
                                                                                                                              // trả
                                                                                                                              // hàng
                                                                                                                              // mình
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = returnItemsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số chi tiết
                                                             // yêu cầu trả hàng
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = returnItemsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm chi tiết yêu
                                                             // cầu trả hàng
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ReturnItemsSearchRequest request = new ReturnItemsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = returnItemsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
