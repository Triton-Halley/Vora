package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateFeedbackRequest {

    @NotNull
    @NotBlank(message = "firstname field required")
    private String firstname;

    @NotNull
    @NotBlank(message = "lastname field required")
    private String lastname;

    @NotNull
    @NotBlank(message = "phone field required")
    private String phone;

    private String email;

    @NotNull
    @NotBlank(message = "message field required")
    private String message;

    private UUID attachment_id;


}
