package com.techpc.utils;

import jakarta.servlet.http.HttpServletRequest;

/**
 * Utility class để lấy IP address của client
 */
public class IpAddressUtil {

    /**
     * Lấy IP address của client từ HttpServletRequest
     *
     * Thứ tự ưu tiên:
     * 1. X-Forwarded-For header (cho proxy/load balancer)
     * 2. X-Real-IP header (cho proxy)
     * 3. RemoteAddr (IP trực tiếp)
     *
     * @param request HttpServletRequest
     * @return IP address của client
     */
    public static String getClientIpAddress(HttpServletRequest request) {
        // Kiểm tra X-Forwarded-For header (được set bởi proxy/load balancer)
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            // X-Forwarded-For có thể chứa nhiều IP, lấy IP đầu tiên
            return xForwardedFor.split(",")[0].trim();
        }

        // Kiểm tra X-Real-IP header (được set bởi nginx/proxy)
        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty()) {
            return xRealIp;
        }

        // Kiểm tra CF-Connecting-IP header (được set bởi Cloudflare)
        String cfConnectingIp = request.getHeader("CF-Connecting-IP");
        if (cfConnectingIp != null && !cfConnectingIp.isEmpty()) {
            return cfConnectingIp;
        }

        // Lấy IP trực tiếp từ remote address
        return request.getRemoteAddr();
    }

    /**
     * Kiểm tra xem IP address có hợp lệ không
     * 
     * @param ipAddress IP address cần kiểm tra
     * @return true nếu hợp lệ, false nếu không
     */
    public static boolean isValidIpAddress(String ipAddress) {
        if (ipAddress == null || ipAddress.isEmpty()) {
            return false;
        }

        // IPv4 pattern
        String ipv4Pattern = "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}"
                + "([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$";

        // IPv6 pattern (đơn giản)
        String ipv6Pattern = "^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|"
                + "([0-9a-fA-F]{1,4}:){1,7}:|"
                + "([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})$";

        return ipAddress.matches(ipv4Pattern) || ipAddress.matches(ipv6Pattern);
    }

    /**
     * Lấy IP address và đảm bảo nó hợp lệ
     * Nếu không hợp lệ, trả về "UNKNOWN"
     * 
     * @param request HttpServletRequest
     * @return IP address hợp lệ hoặc "UNKNOWN"
     */
    public static String getValidClientIpAddress(HttpServletRequest request) {
        String ipAddress = getClientIpAddress(request);
        return isValidIpAddress(ipAddress) ? ipAddress : "UNKNOWN";
    }
}
