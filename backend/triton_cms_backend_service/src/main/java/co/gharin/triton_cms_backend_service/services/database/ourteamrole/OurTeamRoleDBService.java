package co.gharin.triton_cms_backend_service.services.database.ourteamrole;

import co.gharin.triton_cms_backend_service.dto.requests.article.CreateOurTeamRole;
import co.gharin.triton_cms_backend_service.entities.OurTeamRole;
import co.gharin.triton_cms_backend_service.services.repositories.IOurTeamRoleRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OurTeamRoleDBService implements IOurTeamRoleDBService{

    private final IOurTeamRoleRepository ourTeamRoleRepository;

    public OurTeamRoleDBService(IOurTeamRoleRepository ourTeamRoleRepository) {
        this.ourTeamRoleRepository = ourTeamRoleRepository;
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public OurTeamRole create_role(CreateOurTeamRole createOurTeamRole) {
        var newOurteamRole = OurTeamRole.builder()
                .id(UUID.randomUUID())
                .name(createOurTeamRole.getName())
                .create_date(new Date().getTime())
                .update_date(new Date().getTime())
                .deleted(0)
                .build();
        return ourTeamRoleRepository.save(newOurteamRole);
    }

    @Override
    public Page<OurTeamRole> get_role_perpage(Optional<Integer> page, Optional<Integer> length) {
        return ourTeamRoleRepository.getNotDeletedRolePerPage(PageRequest.of(page.orElse(0), length.orElse(8) ));
    }

    @Override
    public List<OurTeamRole> get_roles() {
        return ourTeamRoleRepository.findAllNotDeleted();
    }

    @Override
    public OurTeamRole get_role_by_id(UUID id) {
        return ourTeamRoleRepository.getNotDeletedOurTeamRoleById(id).orElseThrow();
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public OurTeamRole update_role(UUID id, CreateOurTeamRole updateOurTeamRole) {
        var old_role = ourTeamRoleRepository.getNotDeletedOurTeamRoleById(id).orElseThrow();
        old_role.setName(updateOurTeamRole.getName());
        old_role.setUpdate_date(new Date().getTime());
        return ourTeamRoleRepository.save(old_role);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void move_role_to_trash(UUID id) {
        var old_role = ourTeamRoleRepository.getNotDeletedOurTeamRoleById(id).orElseThrow();
        old_role.setDeleted(1);
        old_role.setUpdate_date(new Date().getTime());
        ourTeamRoleRepository.save(old_role);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void restore_role_from_trash(UUID id) {
        var old_role = ourTeamRoleRepository.getDeletedOurTeamRoleById(id).orElseThrow();
        old_role.setDeleted(0);
        old_role.setUpdate_date(new Date().getTime());
        ourTeamRoleRepository.save(old_role);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void delete_deleted_role(UUID id) {
        var old_role = ourTeamRoleRepository.getDeletedOurTeamRoleById(id).orElseThrow();
       ourTeamRoleRepository.delete(old_role);
    }
}
