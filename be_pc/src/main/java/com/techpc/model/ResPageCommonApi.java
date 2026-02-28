package com.techpc.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ResPageCommonApi<T> {
    private T data;
    private int current;
    private int pageSize;
    private long total;
}
