package co.gharin.triton_cms_backend_service.services.database.partnership_cooperation;

import co.gharin.triton_cms_backend_service.dto.requests.CreatePartnershipCooperationRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdatePartnershipApplicationStatus;
import co.gharin.triton_cms_backend_service.entities.PartnershipCooperationRequest;
import org.springframework.data.domain.Page;

import java.util.Optional;
import java.util.UUID;

public interface IPartnerShipCooperationDBService {

    PartnershipCooperationRequest createApplication(CreatePartnershipCooperationRequest pcr);

    Page<PartnershipCooperationRequest> getApplicationPerPage(Optional<Integer> page , Optional<Integer> length);

    PartnershipCooperationRequest getApplication(UUID id);

    PartnershipCooperationRequest updateApplication(UUID id , CreatePartnershipCooperationRequest pcr);

    void moveApplicationToTrash(UUID id);

    void restoreApplicationFromTrash(UUID id);

    void deleteApplication(UUID id);

    void updateApplicationStatus(UUID id , UpdatePartnershipApplicationStatus applicationStatus);
}
