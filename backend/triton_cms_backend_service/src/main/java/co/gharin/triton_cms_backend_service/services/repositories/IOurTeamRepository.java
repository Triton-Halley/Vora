package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.OurTeam;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface IOurTeamRepository extends JpaRepository<OurTeam, UUID> {


    @Query("select o from OurTeam o where o.deleted!=1")
    Page<OurTeam> getNotDeletedProfilesPerPage(Pageable pageable);

    @Query("select o from OurTeam o where o.id =:id and o.deleted!=1")
    Optional<OurTeam> getNotDeletedOurTeamById(UUID id);

    @Query("select o from OurTeam o where o.id =:id and o.deleted=1")
    Optional<OurTeam> getDeletedOurTeamById(UUID id);
}
