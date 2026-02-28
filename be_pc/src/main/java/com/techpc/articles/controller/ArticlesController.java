package com.techpc.articles.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.articles.dto.request.ArticlesAddRequest;
import com.techpc.articles.dto.request.ArticlesPagingRequest;
import com.techpc.articles.dto.request.ArticlesSearchRequest;
import com.techpc.articles.dto.request.ArticlesUpdateRequest;
import com.techpc.articles.service.ArticlesService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/articles")
public class ArticlesController {

    private final ArticlesService articlesService;

    public ArticlesController(ArticlesService articlesService) {
        this.articlesService = articlesService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> add(@RequestBody ArticlesAddRequest request) {
        ApiResponse<?> result = articlesService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STAFF')")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ArticlesUpdateRequest request) {
        request.setArticleId(id);
        ApiResponse<?> result = articlesService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        ApiResponse<?> result = articlesService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    // Public endpoint - ai cũng truy cập được
    @GetMapping
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = articlesService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ArticlesPagingRequest request = new ArticlesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = articlesService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        ArticlesPagingRequest request = new ArticlesPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = articlesService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getByID(@PathVariable Long id) {
        ApiResponse<?> result = articlesService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = articlesService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    public ResponseEntity<?> search(@RequestParam String keyword) {
        ArticlesSearchRequest request = new ArticlesSearchRequest();
        request.setKeyword(keyword);
        ApiResponse<?> result = articlesService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
