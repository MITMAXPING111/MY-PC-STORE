package com.techpc.products.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.products.dto.request.ProductsAddRequest;
import com.techpc.products.dto.request.ProductsListPagingRequest;
import com.techpc.products.dto.request.ProductsPagingRequest;
import com.techpc.products.dto.request.ProductsSearchRequest;
import com.techpc.products.dto.request.ProductsUpdateRequest;
import com.techpc.products.service.ProductsService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/products")
public class ProductsController {

    private final ProductsService productsService;

    public ProductsController(ProductsService productsService) {
        this.productsService = productsService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo sản phẩm
    public ResponseEntity<?> add(@RequestBody ProductsAddRequest request) {
        ApiResponse<?> result = productsService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật sản phẩm
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ProductsUpdateRequest request) {
        request.setProductId(id);
        ApiResponse<?> result = productsService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa sản phẩm
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = productsService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách sản phẩm
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = productsService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách sản phẩm phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ProductsPagingRequest request = new ProductsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = productsService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/category/{categoryId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem sản phẩm theo danh mục
    public ResponseEntity<?> getByCategoryIdPaging(@PathVariable Integer categoryId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ProductsPagingRequest request = new ProductsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = productsService.getByCategoryIdPaging(categoryId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem chi tiết sản phẩm
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = productsService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem sản phẩm theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ProductsPagingRequest request = new ProductsPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = productsService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem tổng số sản phẩm
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = productsService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tìm kiếm sản phẩm
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ProductsSearchRequest request = new ProductsSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = productsService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/featured")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem sản phẩm nổi bật
    public ResponseEntity<?> getFeatured(@RequestParam(required = false) Integer storeId,
            @RequestParam(defaultValue = "8") Integer topN,
            @RequestParam(defaultValue = "false") Boolean onlyInStock) {
        ApiResponse<?> result = productsService.getFeatured(storeId, topN, onlyInStock);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/new-arrivals")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem sản phẩm mới
    public ResponseEntity<?> getNewArrivals(@RequestParam(required = false) Integer storeId,
            @RequestParam(defaultValue = "8") Integer topN,
            @RequestParam(defaultValue = "false") Boolean onlyInStock) {
        ApiResponse<?> result = productsService.getNewArrivals(storeId, topN, onlyInStock);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}/related")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem sản phẩm liên quan
    public ResponseEntity<?> getRelated(@PathVariable Long id,
            @RequestParam(defaultValue = "8") Integer topN,
            @RequestParam(defaultValue = "false") Boolean onlyInStock) {
        ApiResponse<?> result = productsService.getRelated(id, topN, onlyInStock);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/top-selling")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem sản phẩm bán chạy
    public ResponseEntity<?> getTopSelling(@RequestParam(required = false) Integer storeId,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(defaultValue = "8") Integer topN,
            @RequestParam(defaultValue = "false") Boolean onlyInStock) {
        ApiResponse<?> result = productsService.getTopSelling(storeId, categoryId, topN, onlyInStock);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/flash-sale")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem sản phẩm flash sale
    public ResponseEntity<?> getFlashSale(@RequestParam(required = false) Integer storeId,
            @RequestParam(defaultValue = "8") Integer topN,
            @RequestParam(defaultValue = "false") Boolean onlyInStock) {
        ApiResponse<?> result = productsService.getFlashSale(storeId, topN, onlyInStock);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PostMapping("/{id}/increment-view")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tăng lượt xem sản phẩm
    public ResponseEntity<?> incrementView(@PathVariable Long id) {
        ApiResponse<?> result = productsService.incrementView(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PostMapping("/list-paging")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')") // Chỉ Admin/Manager/Staff mới được xem danh sách sản phẩm
                                                             // nâng cao
    public ResponseEntity<?> listPaging(@RequestBody ProductsListPagingRequest request) {
        ApiResponse<?> result = productsService.listPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
