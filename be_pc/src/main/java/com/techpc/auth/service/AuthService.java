package com.techpc.auth.service;

import com.techpc.auth.dto.LoginRequest;
import com.techpc.auth.dto.LoginResponse;
import com.techpc.auth.dto.UserInfo;
import com.techpc.model.ApiResponse;
import com.techpc.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.sql.CallableStatement;
import java.sql.ResultSet;
import java.util.Collections;
import java.util.List;

import java.util.UUID;

@Service
public class AuthService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private JwtService jwtService;

    /**
     * Login with email and password
     * For now, we're using simple password comparison (not hashed)
     * In production, you should use BCrypt or similar
     */
    public ApiResponse<?> login(LoginRequest request) {
        try {
            String sql = "SELECT UserID, StoreID, RoleID, Username, Email, PasswordHash, FullName, PhoneNumber, IsActive "
                    +
                    "FROM [dbo].[Users] WHERE Email = ? AND IsActive = 1";

            return jdbcTemplate.execute((java.sql.Connection conn) -> {
                try (java.sql.PreparedStatement ps = conn.prepareStatement(sql)) {
                    ps.setString(1, request.getEmail());

                    try (ResultSet rs = ps.executeQuery()) {
                        if (rs.next()) {
                            String storedPassword = rs.getString("PasswordHash");

                            // Simple password check (in production, use BCrypt)
                            if (storedPassword != null && storedPassword.equals(request.getPassword())) {
                                // Parse FullName to firstName and lastName
                                String fullName = rs.getString("FullName");
                                String firstName = "";
                                String lastName = "";

                                if (fullName != null && !fullName.trim().isEmpty()) {
                                    String[] nameParts = fullName.trim().split("\\s+", 2);
                                    firstName = nameParts[0];
                                    if (nameParts.length > 1) {
                                        lastName = nameParts[1];
                                    }
                                }

                                // Get role name
                                Integer roleId = rs.getInt("RoleID");
                                String roleName = getRoleName(roleId);

                                // Create user info
                                UserInfo userInfo = UserInfo.builder()
                                        .userId(rs.getLong("UserID"))
                                        .email(rs.getString("Email"))
                                        .username(rs.getString("Username"))
                                        .firstName(firstName)
                                        .lastName(lastName)
                                        .role(roleName)
                                        .storeId(rs.getInt("StoreID"))
                                        .build();

                                // Create UserDetails directly from the ResultSet to generate JWT
                                List<GrantedAuthority> authorities = Collections
                                        .singletonList(new SimpleGrantedAuthority(roleName));
                                UserDetails userDetails = new User(rs.getString("Username"), storedPassword,
                                        authorities);
                                String token = jwtService.generateToken(userDetails);
                                String refreshToken = UUID.randomUUID().toString(); // Refresh token can remain simple
                                                                                    // for now

                                LoginResponse loginResponse = LoginResponse.builder()
                                        .token(token)
                                        .refreshToken(refreshToken)
                                        .user(userInfo)
                                        .build();

                                // Update last login
                                updateLastLogin(rs.getLong("UserID"));

                                return ApiResponse.builder()
                                        .success(true)
                                        .message("Đăng nhập thành công")
                                        .data(loginResponse)
                                        .statusCode(200)
                                        .build();
                            } else {
                                return ApiResponse.builder()
                                        .success(false)
                                        .message("Email hoặc mật khẩu không đúng")
                                        .statusCode(401)
                                        .build();
                            }
                        } else {
                            return ApiResponse.builder()
                                    .success(false)
                                    .message("Email hoặc mật khẩu không đúng")
                                    .statusCode(401)
                                    .build();
                        }
                    }
                }
            });
        } catch (Exception e) {
            e.printStackTrace();
            return ApiResponse.builder()
                    .success(false)
                    .message("Lỗi hệ thống: " + e.getMessage())
                    .statusCode(500)
                    .build();
        }
    }

    /**
     * Get role name by role ID
     */
    private String getRoleName(Integer roleId) {
        if (roleId == null)
            return "USER";

        try {
            String sql = "SELECT RoleName FROM [dbo].[Roles] WHERE RoleID = ?";
            return jdbcTemplate.queryForObject(sql, String.class, roleId);
        } catch (Exception e) {
            return "USER";
        }
    }

    /**
     * Update last login timestamp
     */
    private void updateLastLogin(Long userId) {
        try {
            jdbcTemplate.execute("{call SP_Users_UpdateLastLogin(?)}", (CallableStatement cs) -> {
                cs.setLong(1, userId);

                cs.execute();
                return null;
            });
        } catch (Exception e) {
            // Log error but don't fail the login
            e.printStackTrace();
        }
    }

    /**
     * Logout (for now, just return success)
     * In production with JWT, you might want to blacklist the token
     */
    public ApiResponse<?> logout() {
        return ApiResponse.builder()
                .success(true)
                .message("Đăng xuất thành công")
                .statusCode(200)
                .build();
    }

    /**
     * Get current user info by user ID
     * This would typically be extracted from JWT token
     */
    public ApiResponse<?> getCurrentUser(Long userId) {
        try {
            String sql = "SELECT UserID, StoreID, RoleID, Username, Email, FullName, PhoneNumber " +
                    "FROM [dbo].[Users] WHERE UserID = ? AND IsActive = 1";

            return jdbcTemplate.execute((java.sql.Connection conn) -> {
                try (java.sql.PreparedStatement ps = conn.prepareStatement(sql)) {
                    ps.setLong(1, userId);

                    try (ResultSet rs = ps.executeQuery()) {
                        if (rs.next()) {
                            // Parse FullName
                            String fullName = rs.getString("FullName");
                            String firstName = "";
                            String lastName = "";

                            if (fullName != null && !fullName.trim().isEmpty()) {
                                String[] nameParts = fullName.trim().split("\\s+", 2);
                                firstName = nameParts[0];
                                if (nameParts.length > 1) {
                                    lastName = nameParts[1];
                                }
                            }

                            // Get role name
                            Integer roleId = rs.getInt("RoleID");
                            String roleName = getRoleName(roleId);

                            UserInfo userInfo = UserInfo.builder()
                                    .userId(rs.getLong("UserID"))
                                    .email(rs.getString("Email"))
                                    .username(rs.getString("Username"))
                                    .firstName(firstName)
                                    .lastName(lastName)
                                    .role(roleName)
                                    .storeId(rs.getInt("StoreID"))
                                    .build();

                            return ApiResponse.builder()
                                    .success(true)
                                    .data(userInfo)
                                    .statusCode(200)
                                    .build();
                        } else {
                            return ApiResponse.builder()
                                    .success(false)
                                    .message("User not found")
                                    .statusCode(404)
                                    .build();
                        }
                    }
                }
            });
        } catch (Exception e) {
            e.printStackTrace();
            return ApiResponse.builder()
                    .success(false)
                    .message("Lỗi hệ thống: " + e.getMessage())
                    .statusCode(500)
                    .build();
        }
    }
}
