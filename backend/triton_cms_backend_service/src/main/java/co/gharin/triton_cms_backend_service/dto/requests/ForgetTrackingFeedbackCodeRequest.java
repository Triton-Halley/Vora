package co.gharin.triton_cms_backend_service.dto.requests;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ForgetTrackingFeedbackCodeRequest {

    @NotNull
    @NotBlank(message = "Phone number is Required")
    @Length(max = 11 , min = 11 , message = "Phone number is invalid")
    private long phone;
}
