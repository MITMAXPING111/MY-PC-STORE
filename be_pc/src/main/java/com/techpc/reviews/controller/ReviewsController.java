package com.techpc.reviews.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.reviews.dto.request.ReviewsAddRequest;
import com.techpc.reviews.dto.request.ReviewsPagingRequest;
import com.techpc.reviews.dto.request.ReviewsUpdateRequest;
import com.techpc.reviews.dto.request.ReviewsSearchRequest;
import com.techpc.reviews.service.ReviewsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/reviews")
public class ReviewsController {

    private final ReviewsService reviewsService;

    public ReviewsController(ReviewsService reviewsService) {
        this.reviewsService = reviewsService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()") // Tất cả authenticated users đều được tạo review
    public ResponseEntity<?> add(@RequestBody ReviewsAddRequest request) {
        ApiResponse<?> result = reviewsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @reviewsService.isOwner(#id, authentication.principal.id)")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = reviewsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách reviews
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = reviewsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách reviews phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReviewsPagingRequest request = new ReviewsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = reviewsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @reviewsService.isOwner(#id, authentication.principal.id)")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = reviewsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/customer/{customerId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or #customerId == authentication.principal.id")
    public ResponseEntity<?> getByCustomerID(@PathVariable Long customerId) {
        ApiResponse<?> result = reviewsService.getByCustomerID(customerId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/customer/{customerId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or #customerId == authentication.principal.id")
    public ResponseEntity<?> getByCustomerIDPaging(@PathVariable Long customerId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReviewsPagingRequest request = new ReviewsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = reviewsService.getByCustomerIDPaging(customerId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/product/{productId}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem reviews của sản phẩm
    public ResponseEntity<?> getByProductID(@PathVariable Long productId) {
        ApiResponse<?> result = reviewsService.getByProductID(productId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/product/{productId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem reviews của sản phẩm phân trang
    public ResponseEntity<?> getByProductIDPaging(@PathVariable Long productId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReviewsPagingRequest request = new ReviewsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = reviewsService.getByProductIDPaging(productId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem reviews theo cửa
                                                             // hàng
    public ResponseEntity<?> getByStoreIDPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ReviewsPagingRequest request = new ReviewsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = reviewsService.getByStoreIDPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số reviews
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = reviewsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or @reviewsService.isOwner(#id, authentication.principal.id)")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ReviewsUpdateRequest request) {
        request.setReviewId(id);
        ApiResponse<?> result = reviewsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tìm kiếm reviews
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ReviewsSearchRequest request = new ReviewsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = reviewsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

}
