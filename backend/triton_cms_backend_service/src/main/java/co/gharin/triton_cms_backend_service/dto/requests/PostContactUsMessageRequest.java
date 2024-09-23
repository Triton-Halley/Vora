package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PostContactUsMessageRequest {

    @NotBlank(message = "name field is required")
    private String name;


    private String phoneNumber;

    @Email
    @NotBlank(message = "email field is required")
    private String email;

    @NotBlank(message = "subject field is required")
    private String subject;

    @NotBlank(message = "message field is required")
    private String message;

}
