package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.PartnershipCooperationRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface IPartnershipCooperationRequestRepository extends JpaRepository<PartnershipCooperationRequest ,String> {

    @Query("select p from PartnershipCooperationRequest p where p.id =:s and p.delete != 1")
    Optional<PartnershipCooperationRequest> findByIdAndNotDeleted(String s);

    @Query("select p from PartnershipCooperationRequest p where p.delete!=1")
    Page<PartnershipCooperationRequest> findAllNotDeleted(Pageable pageable);
}
