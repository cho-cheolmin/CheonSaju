package com.cheonsaju.common.health.service;

import com.cheonsaju.common.health.dto.HealthResponse;
import org.springframework.stereotype.Service;

@Service
public class HealthService {

    public HealthResponse getHealth() {
        return new HealthResponse("OK");
    }
}

