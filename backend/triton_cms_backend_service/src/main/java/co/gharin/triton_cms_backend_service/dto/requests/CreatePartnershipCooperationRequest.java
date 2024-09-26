package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.Map;

@Data
public class CreatePartnershipCooperationRequest {
    @NotNull(message = "application field is Required")
    private Map<String ,Object> application;

}
