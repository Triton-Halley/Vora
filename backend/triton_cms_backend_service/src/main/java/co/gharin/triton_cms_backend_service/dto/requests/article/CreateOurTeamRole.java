package co.gharin.triton_cms_backend_service.dto.requests.article;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateOurTeamRole {

    @NotNull(message = "name field is required")
    @NotBlank(message = "name field is required")
    private String name;
}
