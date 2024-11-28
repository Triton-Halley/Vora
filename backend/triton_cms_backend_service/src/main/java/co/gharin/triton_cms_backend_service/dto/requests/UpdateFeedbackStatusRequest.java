package co.gharin.triton_cms_backend_service.dto.requests;

import co.gharin.triton_cms_backend_service.entities.Feedback;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdateFeedbackStatusRequest {

    @NotNull(message = "feedback Id is required")
    private UUID id;

    @NotBlank(message = "feedback status is required")
    @NotNull(message = "feedback status is required")
    private String status;

    private String feedback_response;
}
