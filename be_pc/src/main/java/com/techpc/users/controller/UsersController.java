package com.techpc.users.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.users.dto.request.UsersAddRequest;
import com.techpc.users.dto.request.UsersPagingRequest;
import com.techpc.users.dto.request.UsersSearchRequest;
import com.techpc.users.dto.request.UsersUpdateRequest;
import com.techpc.users.service.UsersService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/users")
public class UsersController {

    private final UsersService usersService;

    public UsersController(UsersService usersService) {
        this.usersService = usersService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin và Manager mới được tạo user mới
    public ResponseEntity<?> add(@RequestBody UsersAddRequest request) {
        ApiResponse<?> result = usersService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or (hasRole('STAFF') and @userSecurityService.canManageUser(authentication.principal.id, #id)) or (hasRole('CUSTOMER') and @userSecurityService.canManageUser(authentication.principal.id, #id))") // Admin/Manager
                                                                                                                                                                                                                                                     // toàn
                                                                                                                                                                                                                                                     // quyền,
                                                                                                                                                                                                                                                     // Staff/Customer
                                                                                                                                                                                                                                                     // chỉ
                                                                                                                                                                                                                                                     // sửa
                                                                                                                                                                                                                                                     // thông
                                                                                                                                                                                                                                                     // tin
                                                                                                                                                                                                                                                     // của
                                                                                                                                                                                                                                                     // mình
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody UsersUpdateRequest request) {
        request.setUserId(id);
        ApiResponse<?> result = usersService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin và Manager mới được xóa user
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = usersService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin và Manager mới được xem danh sách tất cả users
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = usersService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin và Manager mới được xem danh sách users phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        UsersPagingRequest request = new UsersPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = usersService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or (hasRole('STAFF') and @userSecurityService.canAccessStore(authentication.principal.storeId, #storeId))") // Admin/Manager
                                                                                                                                                              // toàn
                                                                                                                                                              // quyền,
                                                                                                                                                              // Staff
                                                                                                                                                              // chỉ
                                                                                                                                                              // xem
                                                                                                                                                              // users
                                                                                                                                                              // trong
                                                                                                                                                              // cửa
                                                                                                                                                              // hàng
                                                                                                                                                              // của
                                                                                                                                                              // mình
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        UsersPagingRequest request = new UsersPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = usersService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or (hasRole('STAFF') and @userSecurityService.canAccessUser(authentication.principal.id, #id)) or (hasRole('CUSTOMER') and @userSecurityService.canAccessUser(authentication.principal.id, #id))") // Admin/Manager
                                                                                                                                                                                                                                                     // toàn
                                                                                                                                                                                                                                                     // quyền,
                                                                                                                                                                                                                                                     // Staff/Customer
                                                                                                                                                                                                                                                     // chỉ
                                                                                                                                                                                                                                                     // xem
                                                                                                                                                                                                                                                     // thông
                                                                                                                                                                                                                                                     // tin
                                                                                                                                                                                                                                                     // của
                                                                                                                                                                                                                                                     // mình
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = usersService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/username/{username}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin và Manager mới được tìm user theo username
    public ResponseEntity<?> getByUsername(@PathVariable String username) {
        ApiResponse<?> result = usersService.getByUsername(username);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin và Manager mới được xem tổng số users
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = usersService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin và Manager mới được tìm kiếm users
    public ResponseEntity<?> search(@RequestParam String keyword) {
        UsersSearchRequest request = new UsersSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = usersService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}/last-login")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF', 'CUSTOMER')") // Tất cả authenticated users đều có thể cập
                                                                         // nhật last login của mình
    public ResponseEntity<?> updateLastLogin(@PathVariable Long id) {
        ApiResponse<?> result = usersService.updateLastLogin(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
