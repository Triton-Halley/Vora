package co.gharin.triton_cms_backend_service.services.database.ourteam;

import co.gharin.triton_cms_backend_service.dto.requests.CreateOurTeamProfileRequest;
import co.gharin.triton_cms_backend_service.entities.OurTeam;
import co.gharin.triton_cms_backend_service.services.database.attachments.IAttachmentsDBService;
import co.gharin.triton_cms_backend_service.services.repositories.IOurTeamRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.Optional;
import java.util.UUID;

@Service
public class OurTeamDBService implements IOurTeamDBService {

    private final IOurTeamRepository ourTeamRepository;

    private final IAttachmentsDBService attachmentsDBService;

    public OurTeamDBService(IOurTeamRepository ourTeamRepository, IAttachmentsDBService attachmentsDBService) {
        this.ourTeamRepository = ourTeamRepository;
        this.attachmentsDBService = attachmentsDBService;
    }


    @Override
    @Transactional(rollbackFor = Throwable.class)
    public OurTeam create_profile(CreateOurTeamProfileRequest ourTeamProfileRequest) {
        var attachment = attachmentsDBService.getAttachmentByIdOptional(ourTeamProfileRequest.getAttachment_id());
        var new_profile = OurTeam.builder()
                .id(UUID.randomUUID().toString())
                .name(ourTeamProfileRequest.getName())
                .role(ourTeamProfileRequest.getRole())
                .description(ourTeamProfileRequest.getDescription())
                .created_date(new Date().getTime())
                .updated_date(new Date().getTime())
                .deleted(0)
                .attachment(attachment.orElse(null))
                .build();

        return ourTeamRepository.save(new_profile);
    }

    @Override
    public Page<OurTeam> get_profiles_perpage(Optional<Integer> page, Optional<Integer> length) {
        return ourTeamRepository.getNotDeletedProfilesPerPage(PageRequest.of(page.orElse(0),length.orElse(8)));
    }

    @Override
    public OurTeam get_profile_by_id(String id) {
        return ourTeamRepository.getNotDeletedOurTeamById(id).orElseThrow();
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public OurTeam update_profile(String id, CreateOurTeamProfileRequest ourTeamProfileRequest) {
        var old_profile = ourTeamRepository.getNotDeletedOurTeamById(id).orElseThrow();
            if(ourTeamProfileRequest.getName() != null){
                old_profile.setName(ourTeamProfileRequest.getName());
            }
            if(ourTeamProfileRequest.getRole() != null){
                old_profile.setRole(ourTeamProfileRequest.getRole());

            }
            if(ourTeamProfileRequest.getDescription() != null){
                old_profile.setDescription(ourTeamProfileRequest.getDescription());

            }
            if(ourTeamProfileRequest.getAttachment_id() > 0 ){
                var attachment = attachmentsDBService.getAttachmentByIdOptional(ourTeamProfileRequest.getAttachment_id());
                attachment.ifPresent(old_profile::setAttachment);

            }
            old_profile.setUpdated_date(new Date().getTime());
            return ourTeamRepository.save(old_profile);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void move_profile_to_trash(String id) {
        var old_profile = ourTeamRepository.getNotDeletedOurTeamById(id).orElseThrow();
        old_profile.setUpdated_date(new Date().getTime());
        old_profile.setDeleted(1);
        ourTeamRepository.save(old_profile);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void restore_profile_from_trash(String id) {
        var old_profile = ourTeamRepository.getNotDeletedOurTeamById(id).orElseThrow();
        old_profile.setUpdated_date(new Date().getTime());
        old_profile.setDeleted(0);
        ourTeamRepository.save(old_profile);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void delete_deleted_profile(String id) {
        var old_profile  = ourTeamRepository.getDeletedOurTeamById(id).orElseThrow();
        ourTeamRepository.delete(old_profile);
    }
}
