package co.gharin.triton_cms_backend_service.services.database.ourteam;

import co.gharin.triton_cms_backend_service.dto.requests.CreateOurTeamProfileRequest;
import co.gharin.triton_cms_backend_service.entities.OurTeam;
import org.springframework.data.domain.Page;

import java.util.Optional;
import java.util.UUID;

public interface IOurTeamDBService {

    OurTeam create_profile(CreateOurTeamProfileRequest ourTeamProfileRequest);

    Page<OurTeam> get_profiles_perpage(Optional<Integer> page , Optional<Integer> length);

    OurTeam get_profile_by_id(UUID id);

    OurTeam update_profile(UUID id , CreateOurTeamProfileRequest ourTeamProfileRequest);

    void move_profile_to_trash(UUID id);

    void restore_profile_from_trash(UUID id);

    void delete_deleted_profile(UUID id);
}
