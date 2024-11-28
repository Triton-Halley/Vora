package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Faq;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IFaqRepository extends JpaRepository<Faq, UUID> {

    @Query("select f from Faq f where f.delete!=1")
    Page<Faq> findAllNotDeleted(Pageable pageable);

    @Query("select f from Faq f where f.delete!=1")
    List<Faq> findAllNotDeleted();

    @Query("select f from Faq f where f.delete!=1 and f.id =:id")
    Optional<Faq> findByIdNotDeleted(UUID id);

    @Query("select f from Faq f where f.delete =1 and f.id =:id")
    Optional<Faq> findByIdDeleted(UUID id);
}
