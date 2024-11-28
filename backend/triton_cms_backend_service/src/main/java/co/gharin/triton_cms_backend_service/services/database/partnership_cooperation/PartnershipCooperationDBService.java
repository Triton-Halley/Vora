package co.gharin.triton_cms_backend_service.services.database.partnership_cooperation;

import co.gharin.triton_cms_backend_service.dto.requests.CreatePartnershipCooperationRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdatePartnershipApplicationStatus;
import co.gharin.triton_cms_backend_service.entities.Feedback;
import co.gharin.triton_cms_backend_service.entities.PartnershipCooperationRequest;
import co.gharin.triton_cms_backend_service.services.repositories.IPartnershipCooperationRequestRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.Optional;
import java.util.UUID;

@Service
public class PartnershipCooperationDBService implements IPartnerShipCooperationDBService{

    private final IPartnershipCooperationRequestRepository repository;

    public PartnershipCooperationDBService(IPartnershipCooperationRequestRepository repository) {
        this.repository = repository;
    }


    @Override
    @Transactional(rollbackFor = Throwable.class)
    public PartnershipCooperationRequest createApplication(CreatePartnershipCooperationRequest pcr) {
        PartnershipCooperationRequest request =
                PartnershipCooperationRequest.builder()
                        .id(UUID.randomUUID())
                        .application(pcr.getApplication())
                        .create_date(new Date().getTime())
                        .update_date(new Date().getTime())
                        .status(Feedback.StatusEnum.pending)
                        .response_message("")
                        .phone(pcr.getApplication().get("phone").toString())
                        .delete(0)
                        .build();
        return repository.save(request);
    }

    @Override
    public Page<PartnershipCooperationRequest> getApplicationPerPage(Optional<Integer> page , Optional<Integer> length) {
        return repository.findAllNotDeleted(PageRequest.of(page.orElse(0),length.orElse(8)));
    }

    @Override
    public PartnershipCooperationRequest getApplication(UUID id) {
        return repository.findByIdAndNotDeleted(id).orElseThrow();
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public PartnershipCooperationRequest updateApplication(UUID id, CreatePartnershipCooperationRequest pcr) {
        var old_pcr = repository.findByIdAndNotDeleted(id).orElseThrow();
        old_pcr.setApplication(pcr.getApplication());
        old_pcr.setUpdate_date(new Date().getTime());
        return repository.save(old_pcr);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void moveApplicationToTrash(UUID id) {
        var old_pcr = repository.findByIdAndNotDeleted(id).orElseThrow();
        old_pcr.setDelete(1);
        repository.save(old_pcr);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void restoreApplicationFromTrash(UUID id) {
        var old_pcr = repository.findByIdAndDeleted(id).orElseThrow();
        old_pcr.setDelete(0);
        repository.save(old_pcr);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void deleteApplication(UUID id) {
        var old_pcr = repository.findByIdAndDeleted(id).orElseThrow();
        repository.delete(old_pcr);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void updateApplicationStatus(UUID id, UpdatePartnershipApplicationStatus applicationStatus) {
        var old_pcr = repository.findByIdAndNotDeleted(id).orElseThrow();
        old_pcr.setStatus(Feedback.StatusEnum.valueOf(applicationStatus.getStatus()));
        old_pcr.setResponse_message(applicationStatus.getResponse_message());
        repository.save(old_pcr);
    }
}
