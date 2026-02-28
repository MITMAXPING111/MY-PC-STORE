package com.techpc.shippingmethods.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.shippingmethods.dto.request.ShippingMethodsAddRequest;
import com.techpc.shippingmethods.dto.request.ShippingMethodsPagingRequest;
import com.techpc.shippingmethods.dto.request.ShippingMethodsSearchRequest;
import com.techpc.shippingmethods.dto.request.ShippingMethodsUpdateRequest;
import com.techpc.shippingmethods.service.ShippingMethodsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/shipping-methods")
public class ShippingMethodsController {

    private final ShippingMethodsService shippingMethodsService;

    public ShippingMethodsController(ShippingMethodsService shippingMethodsService) {
        this.shippingMethodsService = shippingMethodsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo phương thức vận chuyển
    public ResponseEntity<?> add(@RequestBody ShippingMethodsAddRequest request) {
        ApiResponse<?> result = shippingMethodsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật phương thức vận chuyển
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody ShippingMethodsUpdateRequest request) {
        request.setShippingMethodId(id);
        ApiResponse<?> result = shippingMethodsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa phương thức vận chuyển
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = shippingMethodsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách phương thức vận chuyển
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = shippingMethodsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách phương thức vận chuyển phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ShippingMethodsPagingRequest request = new ShippingMethodsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = shippingMethodsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách phương thức vận chuyển theo cửa
                                 // hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ShippingMethodsPagingRequest request = new ShippingMethodsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = shippingMethodsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem chi tiết phương thức vận chuyển
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = shippingMethodsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số phương thức
                                                             // vận chuyển
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = shippingMethodsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tìm kiếm phương thức vận chuyển
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ShippingMethodsSearchRequest request = new ShippingMethodsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = shippingMethodsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
