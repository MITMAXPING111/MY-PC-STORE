package com.techpc.returns.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.returns.dto.request.ReturnsAddRequest;
import com.techpc.returns.dto.request.ReturnsPagingRequest;
import com.techpc.returns.dto.request.ReturnsSearchRequest;
import com.techpc.returns.dto.request.ReturnsUpdateRequest;
import com.techpc.returns.service.ReturnsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/returns")
public class ReturnsController {

    private final ReturnsService returnsService;

    public ReturnsController(ReturnsService returnsService) {
        this.returnsService = returnsService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()") // Tất cả authenticated users đều có thể tạo yêu cầu trả hàng
    public ResponseEntity<?> add(@RequestBody ReturnsAddRequest request) {
        ApiResponse<?> result = returnsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được cập nhật yêu cầu trả
                                                             // hàng
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ReturnsUpdateRequest request) {
        request.setReturnId(id);
        ApiResponse<?> result = returnsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa yêu cầu trả hàng
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = returnsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách yêu cầu
                                                             // trả hàng
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = returnsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách yêu cầu
                                                             // trả hàng phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReturnsPagingRequest request = new ReturnsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = returnsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách yêu cầu
                                                             // trả hàng theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReturnsPagingRequest request = new ReturnsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = returnsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @returnSecurityService.canViewReturn(authentication, #id)") // Admin/Manager/Staff
                                                                                                                          // xem
                                                                                                                          // được
                                                                                                                          // tất
                                                                                                                          // cả,
                                                                                                                          // Customer
                                                                                                                          // chỉ
                                                                                                                          // xem
                                                                                                                          // được
                                                                                                                          // của
                                                                                                                          // mình
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = returnsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số yêu cầu trả
                                                             // hàng
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = returnsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm yêu cầu trả
                                                             // hàng
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ReturnsSearchRequest request = new ReturnsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = returnsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
