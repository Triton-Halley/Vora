package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateCommentRequest {

    @NotNull(message = "username field is required")
    @NotBlank(message = "username field is required")
    private String username;

    @NotNull(message = "email field is required")
    @NotBlank(message = "email field is required")
    @Email(message = "email is invalid")
    private String email;

    @NotBlank(message = "comment field is required")
    @NotNull(message = "comment field is required")
    private String comment;

    @Min(value = 1 ,message = "the article id  value is lower than Minimum , min is 1 ")
    private int article_id;
}
