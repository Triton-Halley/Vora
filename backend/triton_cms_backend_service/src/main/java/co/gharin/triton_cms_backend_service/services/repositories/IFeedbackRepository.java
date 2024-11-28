package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Feedback;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface IFeedbackRepository extends JpaRepository<Feedback, UUID> {


    @Query("select f from Feedback f where f.delete!=1")
    Page<Feedback> getNotDeletedFeedbacksPerpage(Pageable pageable);

    @Query("select f from Feedback f where f.id =:id and f.delete!=1")
    Optional<Feedback> getNotDeletedFeedbackById(UUID id);

    @Query("select f from Feedback f where f.id =:id and f.delete=1")
    Optional<Feedback> getDeletedFeedbackById(UUID id);
}
