package co.gharin.triton_cms_backend_service.services.database.ourteamrole;

import co.gharin.triton_cms_backend_service.dto.requests.article.CreateOurTeamRole;
import co.gharin.triton_cms_backend_service.entities.OurTeamRole;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface IOurTeamRoleDBService {

    OurTeamRole create_role(CreateOurTeamRole createOurTeamRole);
    
    Page<OurTeamRole> get_role_perpage(Optional<Integer> page , Optional<Integer> length);
    List<OurTeamRole> get_roles();

    OurTeamRole get_role_by_id(UUID id);
    
    OurTeamRole update_role(UUID id , CreateOurTeamRole updateOurTeamRole);

    void move_role_to_trash(UUID id);

    void restore_role_from_trash(UUID id);

    void delete_deleted_role(UUID id);
}
