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
public class CreateOurTeamProfileRequest {

    @NotNull(message = "name field must not be null")
    @NotBlank(message = "name field must not be empty")
    private String name;


    @NotNull(message = "role_id field must not be null")
    private UUID role_id;

    private String description;

    private UUID attachment_id;



}
