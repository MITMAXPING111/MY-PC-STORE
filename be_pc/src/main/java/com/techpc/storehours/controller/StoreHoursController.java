package com.techpc.storehours.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.techpc.storehours.dto.request.StoreHoursAddRequest;
import com.techpc.storehours.dto.request.StoreHoursPagingRequest;
import com.techpc.storehours.dto.request.StoreHoursSearchRequest;
import com.techpc.storehours.dto.request.StoreHoursUpdateRequest;
import com.techpc.storehours.service.StoreHoursService;
import com.techpc.model.ApiResponse;

@RestController
@RequestMapping("/api/v1/store-hours")
public class StoreHoursController {

    private final StoreHoursService storeHoursService;

    public StoreHoursController(StoreHoursService storeHoursService) {
        this.storeHoursService = storeHoursService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được tạo giờ mở cửa
    public ResponseEntity<?> add(@RequestBody StoreHoursAddRequest request) {
        ApiResponse<?> result = storeHoursService.add(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được cập nhật giờ mở cửa
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody StoreHoursUpdateRequest request) {
        request.setHourId(id);
        ApiResponse<?> result = storeHoursService.update(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xóa giờ mở cửa
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        ApiResponse<?> result = storeHoursService.delete(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách giờ mở cửa
    public ResponseEntity<?> getAll() {
        ApiResponse<?> result = storeHoursService.getAll();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem danh sách giờ mở cửa phân trang
    public ResponseEntity<?> getAllPaging(@RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        StoreHoursPagingRequest request = new StoreHoursPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = storeHoursService.getAllPaging(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/store/{storeId}/paging")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem giờ mở cửa theo cửa hàng
    public ResponseEntity<?> getByStoreIdPaging(@PathVariable Integer storeId,
            @RequestParam(defaultValue = "1") Integer pageNumber,
            @RequestParam(defaultValue = "10") Integer pageSize) {
        StoreHoursPagingRequest request = new StoreHoursPagingRequest();
        request.setPageNumber(pageNumber);
        request.setPageSize(pageSize);
        ApiResponse<?> result = storeHoursService.getByStoreIdPaging(storeId, request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể xem chi tiết giờ mở cửa
    public ResponseEntity<?> getByID(@PathVariable Integer id) {
        ApiResponse<?> result = storeHoursService.getByID(id);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/total")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')") // Chỉ Admin/Manager mới được xem tổng số giờ mở cửa
    public ResponseEntity<?> getTotal() {
        ApiResponse<?> result = storeHoursService.getTotal();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    @GetMapping("/search")
    @PreAuthorize("permitAll()") // Tất cả người dùng đều có thể tìm kiếm giờ mở cửa
    public ResponseEntity<?> search(@RequestParam(required = false) Integer storeId,
            @RequestParam(required = false) Integer dayOfWeek,
            @RequestParam(required = false) Boolean isOpen) {
        StoreHoursSearchRequest request = new StoreHoursSearchRequest();
        request.setStoreId(storeId);
        request.setDayOfWeek(dayOfWeek);
        request.setIsOpen(isOpen);
        ApiResponse<?> result = storeHoursService.search(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
