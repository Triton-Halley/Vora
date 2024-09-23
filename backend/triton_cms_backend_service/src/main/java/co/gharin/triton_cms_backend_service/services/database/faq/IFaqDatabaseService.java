package co.gharin.triton_cms_backend_service.services.database.faq;

import co.gharin.triton_cms_backend_service.dto.requests.CreateFaqRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateFaqRequest;
import co.gharin.triton_cms_backend_service.entities.Faq;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;

public interface IFaqDatabaseService {
    Faq createFaq(CreateFaqRequest createFaqRequest);

    Page<Faq> getFaqPerPages(Optional<Integer> page);
    List<Faq> getFaqs();

    Faq getFaqById(int faq_id);

    Faq updateFaq(int faq_id , UpdateFaqRequest faqRequest);

    Faq moveFaqToTrash(int faq_id);

    Faq restoreFaqFromTrash(int faq_id);

    void deleteFaq(int faq_id);
}
