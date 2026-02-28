package com.techpc.auditlog.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.auditlog.dto.request.AuditLogInsertRequest;
import com.techpc.auditlog.dto.request.AuditLogPagingRequest;
import com.techpc.auditlog.dto.request.AuditLogSearchRequest;
import com.techpc.auditlog.service.AuditLogService;
import com.techpc.model.ApiResponse;
import com.techpc.utils.IpAddressUtil;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/v1/audit-logs")
public class AuditLogController {

    private final AuditLogService auditLogService;

    public AuditLogController(AuditLogService auditLogService) {
        this.auditLogService = auditLogService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> insert(@RequestBody AuditLogInsertRequest request,
            HttpServletRequest httpRequest) {
        // Tự động lấy IP address nếu không được cung cấp
        if (request.getIpAddress() == null || request.getIpAddress().isEmpty()) {
            request.setIpAddress(IpAddressUtil.getClientIpAddress(httpRequest));
        }
        ApiResponse<?> result = auditLogService.insert(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{logId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> delete(@PathVariable Long logId) {
        ApiResponse<?> result = auditLogService.delete(logId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/store/{storeId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteByStoreId(@PathVariable Integer storeId) {
        ApiResponse<?> result = auditLogService.deleteByStoreId(storeId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = auditLogService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        AuditLogPagingRequest request = new AuditLogPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = auditLogService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{logId}")
    public ResponseEntity<?> getByID(@PathVariable Long logId) {
        ApiResponse<?> result = auditLogService.getByID(logId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        AuditLogPagingRequest request = new AuditLogPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = auditLogService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/user/{userId}/paging")
    public ResponseEntity<?> getByUserIdPaging(@PathVariable Long userId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        AuditLogPagingRequest request = new AuditLogPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = auditLogService.getByUserIdPaging(userId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/action/{action}/paging")
    public ResponseEntity<?> getByActionPaging(@PathVariable String action,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        AuditLogPagingRequest request = new AuditLogPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = auditLogService.getByActionPaging(action, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/entity-type/{entityType}/paging")
    public ResponseEntity<?> getByEntityTypePaging(@PathVariable String entityType,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        AuditLogPagingRequest request = new AuditLogPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = auditLogService.getByEntityTypePaging(entityType, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = auditLogService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PostMapping("/search")
    public ResponseEntity<?> search(@RequestBody AuditLogSearchRequest request) {
        ApiResponse<?> result = auditLogService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
