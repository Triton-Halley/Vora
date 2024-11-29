package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.OurTeam;
import co.gharin.triton_cms_backend_service.entities.OurTeamRole;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IOurTeamRoleRepository extends JpaRepository<OurTeamRole , UUID> {

    @Query("select o from OurTeamRole o where o.deleted!=1")
    Page<OurTeamRole> getNotDeletedRolePerPage(Pageable pageable);

    @Query("select o from OurTeamRole o where o.deleted!=1")
    List<OurTeamRole> findAllNotDeleted();
    @Query("select o from OurTeamRole o where o.id =:id and o.deleted!=1")
    Optional<OurTeamRole> getNotDeletedOurTeamRoleById(UUID id);

    @Query("select o from OurTeamRole o where o.id =:id and o.deleted=1")
    Optional<OurTeamRole> getDeletedOurTeamRoleById(UUID id);

}

