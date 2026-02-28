package com.techpc.contactmessages.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.contactmessages.dto.request.ContactMessagesAddRequest;
import com.techpc.contactmessages.dto.request.ContactMessagesPagingRequest;
import com.techpc.contactmessages.dto.request.ContactMessagesSearchRequest;
import com.techpc.contactmessages.dto.request.ContactMessagesUpdateRequest;
import com.techpc.contactmessages.service.ContactMessagesService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/contact-messages")
public class ContactMessagesController {

    private final ContactMessagesService contactMessagesService;

    public ContactMessagesController(ContactMessagesService contactMessagesService) {
        this.contactMessagesService = contactMessagesService;
    }

    @PostMapping
    @PreAuthorize("permitAll()") // Public - Gửi tin nhắn liên hệ (form liên hệ)
    public ResponseEntity<?> add(@RequestBody ContactMessagesAddRequest request) {
        ApiResponse<?> result = contactMessagesService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được cập nhật tin nhắn liên
                                                             // hệ
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ContactMessagesUpdateRequest request) {
        request.setMessageId(id);
        ApiResponse<?> result = contactMessagesService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa tin nhắn liên hệ
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = contactMessagesService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách tin nhắn
                                                             // liên hệ
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = contactMessagesService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách tin nhắn
                                                             // liên hệ phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ContactMessagesPagingRequest request = new ContactMessagesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = contactMessagesService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách tin nhắn
                                                             // liên hệ theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ContactMessagesPagingRequest request = new ContactMessagesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = contactMessagesService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem chi tiết tin nhắn
                                                             // liên hệ
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = contactMessagesService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số tin nhắn
                                                             // liên hệ
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = contactMessagesService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được tìm kiếm tin nhắn liên
                                                             // hệ
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ContactMessagesSearchRequest request = new ContactMessagesSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = contactMessagesService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
