package com.techpc.wishlists.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.wishlists.dto.request.WishlistsAddRequest;
import com.techpc.wishlists.dto.request.WishlistsPagingRequest;
import com.techpc.wishlists.dto.request.WishlistsSearchRequest;
import com.techpc.wishlists.service.WishlistsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/wishlists")
public class WishlistsController {

    private final WishlistsService wishlistsService;

    public WishlistsController(WishlistsService wishlistsService) {
        this.wishlistsService = wishlistsService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()") // Tất cả authenticated users (Admin/Manager/Staff/Customer) đều có thể thêm vào
                                       // wishlist
    public ResponseEntity<?> add(@RequestBody WishlistsAddRequest request) {
        ApiResponse<?> result = wishlistsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @wishlistSecurityService.canManageWishlist(authentication.principal.id, #id)") // Admin/Manager/Staff
                                                                                                                                             // toàn
                                                                                                                                             // quyền,
                                                                                                                                             // Customer
                                                                                                                                             // chỉ
                                                                                                                                             // xóa
                                                                                                                                             // wishlist
                                                                                                                                             // của
                                                                                                                                             // mình
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = wishlistsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/customer/{customerId}/product/{productId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or (authentication.principal.id == #customerId)") // Admin/Manager/Staff
                                                                                                             // full
                                                                                                             // access,
                                                                                                             // Customer
                                                                                                             // only own
                                                                                                             // data
    public ResponseEntity<?> deleteByCustomerIDAndProductID(@PathVariable Long customerId,
            @PathVariable Long productId) {
        ApiResponse<?> result = wishlistsService.deleteByCustomerIDAndProductID(customerId, productId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/check/{customerId}/{productId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or (authentication.principal.id == #customerId)") // Admin/Manager/Staff
                                                                                                             // full
                                                                                                             // access,
                                                                                                             // Customer
                                                                                                             // only own
                                                                                                             // data
    public ResponseEntity<?> checkExists(@PathVariable Long customerId,
            @PathVariable Long productId) {
        ApiResponse<?> result = wishlistsService.checkExists(customerId, productId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Only Admin/Manager/Staff can view all wishlists
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = wishlistsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Only Admin/Manager/Staff can view paginated wishlists
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        WishlistsPagingRequest request = new WishlistsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = wishlistsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/customer/{customerId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or (authentication.principal.id == #customerId)") // Admin/Manager/Staff
                                                                                                             // full
                                                                                                             // access,
                                                                                                             // Customer
                                                                                                             // only own
                                                                                                             // data
    public ResponseEntity<?> getByCustomerID(@PathVariable Long customerId) {
        ApiResponse<?> result = wishlistsService.getByCustomerID(customerId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/customer/{customerId}/paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or (authentication.principal.id == #customerId)") // Admin/Manager/Staff
                                                                                                             // full
                                                                                                             // access,
                                                                                                             // Customer
                                                                                                             // only own
                                                                                                             // data
    public ResponseEntity<?> getByCustomerIDPaging(@PathVariable Long customerId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        WishlistsPagingRequest request = new WishlistsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = wishlistsService.getByCustomerIDPaging(customerId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF') or @wishlistSecurityService.isOwner(authentication.principal.id, #id)") // Admin/Manager/Staff
                                                                                                                                   // full
                                                                                                                                   // access,
                                                                                                                                   // Customer
                                                                                                                                   // only
                                                                                                                                   // own
                                                                                                                                   // data
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = wishlistsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Only Admin/Manager/Staff can view total count
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = wishlistsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Only Admin/Manager/Staff can search wishlists
    public ResponseEntity<?> search(@RequestParam String keyword) {
        WishlistsSearchRequest request = new WishlistsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = wishlistsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
