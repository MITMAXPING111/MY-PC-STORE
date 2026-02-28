package com.techpc.auth.controller;

import com.techpc.auth.dto.LoginRequest;
import com.techpc.auth.service.AuthService;
import com.techpc.model.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /**
     * Login endpoint
     * POST /api/v1/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        ApiResponse<?> result = authService.login(request);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Logout endpoint
     * POST /api/v1/auth/logout
     */
    @PostMapping("/logout")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> logout() {
        ApiResponse<?> result = authService.logout();
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }

    /**
     * Get current user info
     * GET /api/v1/auth/me
     * In production, you would extract userId from JWT token
     * For now, we'll accept it as a query parameter
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestParam(required = false) Long userId) {
        if (userId == null) {
            // In production, extract from JWT token
            // For now, return error
            ApiResponse<?> result = ApiResponse.builder()
                    .success(false)
                    .message("User ID is required")
                    .statusCode(400)
                    .build();
            return ResponseEntity.status(result.getStatusCode()).body(result);
        }

        ApiResponse<?> result = authService.getCurrentUser(userId);
        return ResponseEntity.status(result.getStatusCode()).body(result);
    }
}
