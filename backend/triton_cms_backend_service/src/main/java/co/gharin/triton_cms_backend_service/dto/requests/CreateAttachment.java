package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateAttachment {

    @Min(value = 0 , message = "attachment id is require")
    @NotNull
    private int id;

    @NotBlank
    private String fileName ;

    @NotBlank
    private String type ;

    private Map<String,Object> fileAttribute;
}
