package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ValidateEmailRequest {

    @Email(message = "Email is Invalid")
    @NotBlank(message = "Email field is Required")
    private String email;
}
