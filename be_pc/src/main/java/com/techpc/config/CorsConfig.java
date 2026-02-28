package com.techpc.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
public class CorsConfig {
    // khi chạy chỉ cần 1 bean là được

    // bean này là có security
    // @Bean
    // public CorsConfigurationSource corsConfigurationSource() {
    // CorsConfiguration configuration = new CorsConfiguration();
    //
    // // cho phép các URL nào có thể kết nối tới backend
    //// configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000",
    // "http://localhost:5173", "http://42.96.16.202:8081",
    // "http://42.96.16.202:8083", "https://bacmyhospital.vn",
    // "http://bacmyhospital.vn"));
    // configuration.setAllowedOriginPatterns(Arrays.asList("*")); // <-- dùng cái
    // này
    //
    // // các method nào đc kết nối
    // configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE",
    // "OPTIONS"));
    //
    // // các phần header được phép gửi lên
    // configuration.setAllowedHeaders(Arrays.asList("Authorization",
    // "Content-Type", "Accept"));
    //
    // // gửi kèm cookies hay không
    // configuration.setAllowCredentials(true);
    //
    // // thời gian pre-flight request có thể cache (tính theo seconds)
    // configuration.setMaxAge(3600L);
    //
    // UrlBasedCorsConfigurationSource source = new
    // UrlBasedCorsConfigurationSource();
    // // cấu hình cors cho tất cả api
    // source.registerCorsConfiguration("/**", configuration);
    //
    // // Cấu hình CORS như trên
    // System.out.println("CORS Configuration is being applied");
    //
    // return source;
    // }

    // bean dành cho dự án CÓ Spring-Security. SecurityFilterChain sẽ tự dùng.
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(
                Arrays.asList("http://localhost:5173", "http://127.0.0.1:5173", "https://admin.techpc.vn", "*"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        System.out.println("CORS Configuration Source applied");
        return source;
    }
}
