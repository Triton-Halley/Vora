package co.gharin.triton_cms_backend_service.dto.requests;

import co.gharin.triton_cms_backend_service.entities.Feedback;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdatePartnershipApplicationStatus {

    private String status;

    private String response_message;

}
