package co.gharin.triton_cms_backend_service.dto.requests;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdateFaqRequest {

    private String question;

    private String answer;
}
