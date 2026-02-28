package com.techpc.paymentmethods.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.paymentmethods.dto.request.PaymentMethodsAddRequest;
import com.techpc.paymentmethods.dto.request.PaymentMethodsPagingRequest;
import com.techpc.paymentmethods.dto.request.PaymentMethodsSearchRequest;
import com.techpc.paymentmethods.dto.request.PaymentMethodsUpdateRequest;
import com.techpc.paymentmethods.service.PaymentMethodsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/payment-methods")
public class PaymentMethodsController {

    private final PaymentMethodsService paymentMethodsService;

    public PaymentMethodsController(PaymentMethodsService paymentMethodsService) {
        this.paymentMethodsService = paymentMethodsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo phương thức thanh toán
    public ResponseEntity<?> add(@RequestBody PaymentMethodsAddRequest request) {
        ApiResponse<?> result = paymentMethodsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật phương thức thanh toán
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody PaymentMethodsUpdateRequest request) {
        request.setPaymentMethodId(id);
        ApiResponse<?> result = paymentMethodsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa phương thức thanh toán
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = paymentMethodsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()") // Tất cả người dùng đã xác thực đều có thể xem danh sách phương thức thanh toán
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = paymentMethodsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách phương thức thanh toán phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        PaymentMethodsPagingRequest request = new PaymentMethodsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = paymentMethodsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách phương thức thanh toán theo cửa
                                 // hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        PaymentMethodsPagingRequest request = new PaymentMethodsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = paymentMethodsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem chi tiết phương thức thanh toán
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = paymentMethodsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số phương thức
                                                             // thanh toán
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = paymentMethodsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("isAuthenticated()") // Tất cả người dùng đã xác thực đều có thể tìm kiếm phương thức thanh toán
    public ResponseEntity<?> search(@RequestParam String keyword) {
        PaymentMethodsSearchRequest request = new PaymentMethodsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = paymentMethodsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
