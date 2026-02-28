package com.techpc.shipments.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.shipments.dto.request.ShipmentsAddRequest;
import com.techpc.shipments.dto.request.ShipmentsPagingRequest;
import com.techpc.shipments.dto.request.ShipmentsSearchRequest;
import com.techpc.shipments.dto.request.ShipmentsUpdateRequest;
import com.techpc.shipments.service.ShipmentsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/shipments")
public class ShipmentsController {

    private final ShipmentsService shipmentsService;

    public ShipmentsController(ShipmentsService shipmentsService) {
        this.shipmentsService = shipmentsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> add(@RequestBody ShipmentsAddRequest request) {
        ApiResponse<?> result = shipmentsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ShipmentsUpdateRequest request) {
        request.setShipmentId(id);
        ApiResponse<?> result = shipmentsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = shipmentsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = shipmentsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ShipmentsPagingRequest request = new ShipmentsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = shipmentsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ShipmentsPagingRequest request = new ShipmentsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = shipmentsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @authorizationService.canAccessShipment(authentication.principal.id, authentication.principal.role, #id)")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = shipmentsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = shipmentsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ShipmentsSearchRequest request = new ShipmentsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = shipmentsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
