package co.gharin.triton_cms_backend_service.services.database.partnership_cooperation;

import co.gharin.triton_cms_backend_service.dto.requests.CreatePartnershipCooperationRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdatePartnershipApplicationStatus;
import co.gharin.triton_cms_backend_service.entities.PartnershipCooperationRequest;
import org.springframework.data.domain.Page;

import java.util.Optional;

public interface IPartnerShipCooperationDBService {

    PartnershipCooperationRequest createApplication(CreatePartnershipCooperationRequest pcr);

    Page<PartnershipCooperationRequest> getApplicationPerPage(Optional<Integer> page , Optional<Integer> length);

    PartnershipCooperationRequest getApplication(String id);

    PartnershipCooperationRequest updateApplication(String id , CreatePartnershipCooperationRequest pcr);

    void moveApplicationToTrash(String id);

    void RestoreApplicationFromTrash(String id);

    void deleteApplication(String id);

    void updateApplicationStatus(String id , UpdatePartnershipApplicationStatus applicationStatus);
}
