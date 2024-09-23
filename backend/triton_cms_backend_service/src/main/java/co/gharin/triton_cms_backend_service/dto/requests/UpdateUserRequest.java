package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdateUserRequest {

    private String name;

    @Email(message = "Email is Invalid")
    private String email;

    private String role;

    @Max(value = 1,message = "the status value is higher than Maximum")
    @Min(value = 0,message = "the status value is lower than Minimum")
    private int status = 1;
}
