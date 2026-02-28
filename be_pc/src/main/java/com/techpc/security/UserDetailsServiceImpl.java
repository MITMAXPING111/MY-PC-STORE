package com.techpc.security;

import com.techpc.model.ApiResponse;
import com.techpc.users.service.UsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Map;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UsersService usersService;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        ApiResponse<?> response = usersService.getByUsername(username);

        if (response.getData() == null) {
            throw new UsernameNotFoundException("Không tìm thấy người dùng với username: " + username);
        }

        @SuppressWarnings("unchecked")
        Map<String, Object> userData = (Map<String, Object>) response.getData();

        // Log toàn bộ userData để xem cấu trúc
        System.out.println("Full userData from database: " + userData);

        String storedUsername = (String) userData.get("username");
        String passwordHash = (String) userData.get("passwordHash");

        // Lấy roleId và chuyển đổi thành role tương ứng
        Integer roleId = (Integer) userData.get("roleId");
        String role = null;

        if (roleId != null) {
            switch (roleId) {
                case 1:
                    role = "ADMIN";
                    break;
                case 2:
                    role = "MANAGER";
                    break;
                case 3:
                    role = "STAFF";
                    break;
                default:
                    role = "USER";
                    break;
            }
        }

        System.out.println("Raw roleId from database: " + roleId); // Log roleId thô từ database
        System.out.println("Raw role from database: " + role); // Log role sau khi chuyển đổi

        if (role == null) {
            role = "USER"; // Gán quyền mặc định nếu không có
        }

        // Thêm tiền tố ROLE_
        role = "ROLE_" + role;
        System.out.println("Final role after processing: " + role); // Log role sau khi xử lý

        List<GrantedAuthority> authorities = Collections.singletonList(
                new SimpleGrantedAuthority(role));

        System.out.println("User authorities: " + authorities); // Log authorities

        return new User(storedUsername, passwordHash, authorities);
    }
}
