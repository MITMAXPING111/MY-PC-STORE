package com.techpc.invoices.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.invoices.dto.request.InvoicesAddRequest;
import com.techpc.invoices.dto.request.InvoicesPagingRequest;
import com.techpc.invoices.dto.request.InvoicesSearchRequest;
import com.techpc.invoices.dto.request.InvoicesUpdateRequest;
import com.techpc.invoices.service.InvoicesService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/invoices")
public class InvoicesController {

    private final InvoicesService invoicesService;

    public InvoicesController(InvoicesService invoicesService) {
        this.invoicesService = invoicesService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tạo hóa đơn
    public ResponseEntity<?> add(@RequestBody InvoicesAddRequest request) {
        ApiResponse<?> result = invoicesService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật hóa đơn
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody InvoicesUpdateRequest request) {
        request.setInvoiceId(id);
        ApiResponse<?> result = invoicesService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa hóa đơn
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = invoicesService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tất cả hóa đơn
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = invoicesService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách hóa đơn
                                                             // phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        InvoicesPagingRequest request = new InvoicesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = invoicesService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or (hasRole('CUSTOMER') and @authorizationService.isCustomerOfStore(authentication.principal.id, #storeId))")
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        InvoicesPagingRequest request = new InvoicesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = invoicesService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or (hasRole('CUSTOMER') and @authorizationService.isCustomerOfInvoice(authentication.principal.id, #id))")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = invoicesService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số hóa đơn
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = invoicesService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm hóa đơn
    public ResponseEntity<?> search(@RequestParam String keyword) {
        InvoicesSearchRequest request = new InvoicesSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = invoicesService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
