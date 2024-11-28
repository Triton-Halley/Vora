package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Contactus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface IContactusRepository extends JpaRepository<Contactus, UUID> {

    @Query("select c from Contactus c where c.id =:id and c.deleted!=1")
    Optional<Contactus> findContactusByIdAndNotDeleted(UUID id);

    @Query("select c from Contactus c where c.id =:id and c.deleted=1")
    Optional<Contactus> findContactusByIdAndDeleted(UUID id);

}
