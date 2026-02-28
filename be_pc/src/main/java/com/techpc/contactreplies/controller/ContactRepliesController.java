package com.techpc.contactreplies.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.contactreplies.dto.request.ContactRepliesAddRequest;
import com.techpc.contactreplies.dto.request.ContactRepliesUpdateRequest;
import com.techpc.contactreplies.dto.request.ContactRepliesPagingRequest;
import com.techpc.contactreplies.dto.request.ContactRepliesSearchRequest;
import com.techpc.contactreplies.service.ContactRepliesService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/contact-replies")
@PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Mặc định tất cả endpoint đều yêu cầu quyền
                                                         // Admin/Manager/Staff
public class ContactRepliesController {

    private final ContactRepliesService contactRepliesService;

    public ContactRepliesController(ContactRepliesService contactRepliesService) {
        this.contactRepliesService = contactRepliesService;
    }

    /**
     * Thêm trả lời liên hệ mới
     */
    @PostMapping
    // Admin/Manager/Staff - Thêm trả lời liên hệ mới
    public ResponseEntity<?> add(@RequestBody ContactRepliesAddRequest request) {
        ApiResponse<?> result = contactRepliesService.insert(
                request.getStoreId(),
                request.getMessageId(),
                request.getStaffId(),
                request.getReplyContent(),
                request.getIsInternal());
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Cập nhật trả lời liên hệ
     */
    @PutMapping("/{id}")
    // Admin/Manager/Staff - Cập nhật trả lời liên hệ
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ContactRepliesUpdateRequest request) {
        request.setReplyId(id);
        ApiResponse<?> result = contactRepliesService.update(
                request.getReplyId(),
                request.getStoreId(),
                request.getMessageId(),
                request.getStaffId(),
                request.getReplyContent(),
                request.getIsInternal());
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Xóa trả lời liên hệ
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa trả lời liên hệ
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = contactRepliesService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Lấy tất cả trả lời liên hệ
     */
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = contactRepliesService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Lấy tất cả trả lời liên hệ phân trang
     */
    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ContactRepliesPagingRequest request = new ContactRepliesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = contactRepliesService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Lấy trả lời liên hệ theo ID
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = contactRepliesService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Lấy trả lời liên hệ theo MessageID
     */
    @GetMapping("/message/{messageId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getByMessageID(@PathVariable Long messageId) {
        ApiResponse<?> result = contactRepliesService.getByMessageID(messageId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Lấy trả lời liên hệ theo MessageID phân trang
     */
    @GetMapping("/message/{messageId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getByMessageIDPaging(@PathVariable Long messageId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ApiResponse<?> result = contactRepliesService.getByMessageIDPaging(messageId, pageNumber, pageSize);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Lấy trả lời liên hệ theo StoreID phân trang
     */
    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getByStoreIDPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ApiResponse<?> result = contactRepliesService.getByStoreIDPaging(storeId, pageNumber, pageSize);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Lấy tổng số trả lời liên hệ
     */
    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = contactRepliesService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Tìm kiếm trả lời liên hệ
     */
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ContactRepliesSearchRequest request = new ContactRepliesSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = contactRepliesService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
