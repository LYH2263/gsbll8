package com.example.sixianghui.common;

import lombok.Data;

/**
 * 统一 API 响应封装类
 * 符合企业级开发规范
 */
@Data
public class Result<T> {
    private Integer code;
    private String message;
    private T data;

    private Result(Integer code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
    }

    /**
     * 成功响应
     */
    public static <T> Result<T> success(T data) {
        return new Result<>(200, "success", data);
    }

    /**
     * 成功响应（无数据）
     */
    public static <T> Result<T> success() {
        return new Result<>(200, "success", null);
    }

    /**
     * 错误响应
     */
    public static <T> Result<T> error(String message) {
        return new Result<>(500, message, null);
    }

    /**
     * 自定义响应
     */
    public static <T> Result<T> custom(Integer code, String message, T data) {
        return new Result<>(code, message, data);
    }
}
