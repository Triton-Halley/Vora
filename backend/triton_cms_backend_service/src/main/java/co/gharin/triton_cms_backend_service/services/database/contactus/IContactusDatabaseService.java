package co.gharin.triton_cms_backend_service.services.database.contactus;

import co.gharin.triton_cms_backend_service.dto.requests.PostContactUsMessageRequest;
import co.gharin.triton_cms_backend_service.entities.Contactus;
import org.springframework.data.domain.Page;

import java.util.Optional;
import java.util.UUID;

public interface IContactusDatabaseService {

    Page<Contactus> getContactusFormPerpage(Optional<Integer> page , Optional<Integer> length);

    Contactus createContactusFormMessage(PostContactUsMessageRequest contactus_data);

    void moveContactusToTrash(UUID contactus_id);

    void restoreContactusFromTrash(UUID contactus_id);

    void deleteContactus(UUID contactus_id);

    Contactus getContactusByIdNotDeleted(UUID id);

}
