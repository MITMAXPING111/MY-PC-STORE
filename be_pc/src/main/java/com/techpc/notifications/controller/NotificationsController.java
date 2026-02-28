package com.techpc.notifications.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.notifications.dto.request.NotificationsInsertRequest;
import com.techpc.notifications.dto.request.NotificationsPagingRequest;
import com.techpc.notifications.dto.request.NotificationsUpdateRequest;
import com.techpc.notifications.service.NotificationsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationsController {

    private final NotificationsService notificationsService;

    public NotificationsController(NotificationsService notificationsService) {
        this.notificationsService = notificationsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tạo thông báo
    public ResponseEntity<?> insert(@RequestBody NotificationsInsertRequest request) {
        ApiResponse<?> result = notificationsService.insert(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @authorizationService.canAccessNotification(authentication.principal.id, #id)") // Admin/Manager/Staff
                                                                                                                                              // or
                                                                                                                                              // only
                                                                                                                                              // own
                                                                                                                                              // notification
                                                                                                                                              // (Customer)
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody NotificationsUpdateRequest request) {
        request.setNotificationId(id);
        ApiResponse<?> result = notificationsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @authorizationService.canAccessNotification(authentication.principal.id, #id)") // Admin/Manager/Staff
                                                                                                                                              // or
                                                                                                                                              // only
                                                                                                                                              // own
                                                                                                                                              // notification
                                                                                                                                              // (Customer)
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = notificationsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/user/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or #userId == authentication.principal.id") // Admin/Manager/Staff
                                                                                                       // hoặc chỉ user
                                                                                                       // của chính mình
    public ResponseEntity<?> deleteByUserId(@PathVariable Long userId) {
        ApiResponse<?> result = notificationsService.deleteByUserId(userId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách thông báo
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = notificationsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách thông báo
                                                             // phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        NotificationsPagingRequest request = new NotificationsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = notificationsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @authorizationService.canAccessNotification(authentication.principal.id, #id)") // Admin/Manager/Staff
                                                                                                                                              // hoặc
                                                                                                                                              // chỉ
                                                                                                                                              // notification
                                                                                                                                              // của
                                                                                                                                              // chính
                                                                                                                                              // mình
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = notificationsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem thông báo theo cửa
                                                             // hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        NotificationsPagingRequest request = new NotificationsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = notificationsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/user/{userId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or #userId == authentication.principal.id") // Admin/Manager/Staff
                                                                                                       // hoặc chỉ user
                                                                                                       // của chính mình
    public ResponseEntity<?> getByUserIdPaging(@PathVariable Long userId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        NotificationsPagingRequest request = new NotificationsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = notificationsService.getByUserIdPaging(userId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/type/{type}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem thông báo theo loại
    public ResponseEntity<?> getByTypePaging(@PathVariable String type,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        NotificationsPagingRequest request = new NotificationsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = notificationsService.getByTypePaging(type, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số thông báo
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = notificationsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/user/{userId}/unread-count")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or #userId == authentication.principal.id") // Admin/Manager/Staff
                                                                                                       // hoặc chỉ user
                                                                                                       // của chính mình
    public ResponseEntity<?> getUnreadCount(@PathVariable Long userId) {
        ApiResponse<?> result = notificationsService.getUnreadCount(userId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/user/{userId}/unread/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or #userId == authentication.principal.id") // Admin/Manager/Staff
                                                                                                       // hoặc chỉ user
                                                                                                       // của chính mình
    public ResponseEntity<?> getUnreadPaging(@PathVariable Long userId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        NotificationsPagingRequest request = new NotificationsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = notificationsService.getUnreadPaging(userId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}/mark-as-read")
    @PreAuthorize("isAuthenticated()") // Bất kỳ user nào đã đăng nhập đều có thể đánh dấu đã đọc
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {
        ApiResponse<?> result = notificationsService.markAsRead(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/user/{userId}/mark-all-as-read")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or #userId == authentication.principal.id") // Admin/Manager/Staff
                                                                                                       // hoặc chỉ user
                                                                                                       // của chính mình
    public ResponseEntity<?> markAllAsRead(@PathVariable Long userId) {
        ApiResponse<?> result = notificationsService.markAllAsRead(userId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm thông báo
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ApiResponse<?> result = notificationsService.search(keyword);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

}
