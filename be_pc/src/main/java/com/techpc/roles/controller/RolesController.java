package com.techpc.roles.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.roles.dto.request.RolesAddRequest;
import com.techpc.roles.dto.request.RolesSearchRequest;
import com.techpc.roles.dto.request.RolesUpdateRequest;
import com.techpc.roles.service.RolesService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/roles")
public class RolesController {

    private final RolesService rolesService;

    public RolesController(RolesService rolesService) {
        this.rolesService = rolesService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')") // Chỉ Admin mới được tạo role mới
    public ResponseEntity<?> add(@RequestBody RolesAddRequest request) {
        ApiResponse<?> result = rolesService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')") // Chỉ Admin mới được cập nhật role
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody RolesUpdateRequest request) {
        request.setRoleId(id);
        ApiResponse<?> result = rolesService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')") // Chỉ Admin mới được xóa role
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = rolesService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Admin và Manager được xem danh sách role
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = rolesService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Admin và Manager được xem chi tiết role
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = rolesService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Admin và Manager được xem tổng số role
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = rolesService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Admin và Manager được tìm kiếm role
    public ResponseEntity<?> search(@RequestParam String keyword) {
        RolesSearchRequest request = new RolesSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = rolesService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
