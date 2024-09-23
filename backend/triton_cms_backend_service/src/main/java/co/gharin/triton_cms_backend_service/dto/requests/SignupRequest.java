package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.*;
import lombok.Data;
@Data
public class SignupRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Password is required")
    private String password;

    @Email(message = "Email is Invalid")
    @NotBlank(message = "Email is required")
    private String email;

    @NotBlank(message = "Role is required")
    private String role;

    @Max(value = 1,message = "the status value is higher than Maximum")
    @Min(value = 0,message = "the status value is lower than Minimum")
    private int status;
}
