package com.techpc.products.controller;

import com.techpc.products.dto.request.ProductImagesInsertRequest;
import com.techpc.products.dto.request.ProductImagesUpdateRequest;
import com.techpc.products.dto.request.ProductImagesPagingRequest;
import com.techpc.products.dto.request.ProductImagesGetByProductIdPagingRequest;
import com.techpc.products.service.ProductImagesService;
import com.techpc.model.ApiResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/product-images")
@CrossOrigin(origins = "*")
public class ProductImagesController {

    @Autowired
    private ProductImagesService productImagesService;

    /**
     * Thêm hình ảnh sản phẩm mới
     */
    @PostMapping("/insert")
    public ResponseEntity<ApiResponse<?>> insert(@RequestBody ProductImagesInsertRequest request) {
        ApiResponse<?> response = productImagesService.insert(request);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Cập nhật hình ảnh sản phẩm
     */
    @PutMapping("/update")
    public ResponseEntity<ApiResponse<?>> update(@RequestBody ProductImagesUpdateRequest request) {
        ApiResponse<?> response = productImagesService.update(request);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Xóa hình ảnh sản phẩm theo ImageID
     */
    @DeleteMapping("/delete/{imageId}")
    public ResponseEntity<ApiResponse<?>> delete(@PathVariable Long imageId) {
        ApiResponse<?> response = productImagesService.delete(imageId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Xóa tất cả hình ảnh sản phẩm theo ProductID
     */
    @DeleteMapping("/delete-by-product/{productId}")
    public ResponseEntity<ApiResponse<?>> deleteByProductId(@PathVariable Long productId) {
        ApiResponse<?> response = productImagesService.deleteByProductId(productId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Lấy tất cả hình ảnh sản phẩm
     */
    @GetMapping("/get-all")
    public ResponseEntity<ApiResponse<?>> getAll() {
        ApiResponse<?> response = productImagesService.getAll();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Lấy tất cả hình ảnh sản phẩm với phân trang
     */
    @PostMapping("/get-all-paging")
    public ResponseEntity<ApiResponse<?>> getAllPaging(@RequestBody ProductImagesPagingRequest request) {
        ApiResponse<?> response = productImagesService.getAllPaging(request);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Lấy hình ảnh sản phẩm theo ImageID
     */
    @GetMapping("/get-by-id/{imageId}")
    public ResponseEntity<ApiResponse<?>> getById(@PathVariable Long imageId) {
        ApiResponse<?> response = productImagesService.getById(imageId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Lấy danh sách hình ảnh sản phẩm theo ProductID
     */
    @GetMapping("/get-by-product/{productId}")
    public ResponseEntity<ApiResponse<?>> getByProductId(@PathVariable Long productId) {
        ApiResponse<?> response = productImagesService.getByProductId(productId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Lấy danh sách hình ảnh sản phẩm theo ProductID với phân trang
     */
    @PostMapping("/get-by-product-paging")
    public ResponseEntity<ApiResponse<?>> getByProductIdPaging(
            @RequestBody ProductImagesGetByProductIdPagingRequest request) {
        ApiResponse<?> response = productImagesService.getByProductIdPaging(request);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Lấy tổng số hình ảnh sản phẩm
     */
    @GetMapping("/get-total")
    public ResponseEntity<ApiResponse<?>> getTotal() {
        ApiResponse<?> response = productImagesService.getTotal();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Lấy tổng số hình ảnh sản phẩm theo ProductID
     */
    @GetMapping("/get-total-by-product/{productId}")
    public ResponseEntity<ApiResponse<?>> getTotalByProductId(@PathVariable Long productId) {
        ApiResponse<?> response = productImagesService.getTotalByProductId(productId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

}

