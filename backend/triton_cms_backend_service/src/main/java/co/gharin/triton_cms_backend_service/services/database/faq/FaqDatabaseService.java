package co.gharin.triton_cms_backend_service.services.database.faq;

import co.gharin.triton_cms_backend_service.dto.requests.CreateFaqRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateFaqRequest;
import co.gharin.triton_cms_backend_service.entities.Faq;
import co.gharin.triton_cms_backend_service.services.repositories.IFaqRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class FaqDatabaseService implements IFaqDatabaseService{

    private final IFaqRepository faqRepository;

    public FaqDatabaseService(IFaqRepository faqRepository) {
        this.faqRepository = faqRepository;
    }

    @Override
    public Faq createFaq(CreateFaqRequest createFaqRequest) {
        Faq newFaq = new Faq(UUID.randomUUID(), createFaqRequest.getQuestion(), createFaqRequest.getAnswer(),
                new Date().getTime() , new Date().getTime(),0);
        return faqRepository.save(newFaq);
    }

    @Override
    public Page<Faq> getFaqPerPages(Optional<Integer> page) {
        return faqRepository.findAllNotDeleted(PageRequest.of(page.orElse(0),8 ));
    }

    @Override
    public List<Faq> getFaqs() {
        return faqRepository.findAllNotDeleted();
    }

    @Override
    public Faq getFaqById(UUID faq_id) {
        return faqRepository.findByIdNotDeleted(faq_id).orElseThrow();
    }

    @Override
    public Faq updateFaq(UUID faq_id, UpdateFaqRequest faqRequest) {
        var old_faq = faqRepository.findByIdNotDeleted(faq_id).orElseThrow();
        if(faqRequest.getQuestion() !=null){
            old_faq.setQuestion(faqRequest.getQuestion());
        }
        if(faqRequest.getAnswer() !=null){
            old_faq.setAnswer(faqRequest.getAnswer());
        }
        old_faq.setUpdate_date(new Date().getTime());
        return faqRepository.save(old_faq);
    }

    @Override
    public Faq moveFaqToTrash(UUID faq_id) {
        var old_faq = faqRepository.findByIdNotDeleted(faq_id).orElseThrow();
        old_faq.setDelete(1);
        old_faq.setUpdate_date(new Date().getTime());
        return faqRepository.save(old_faq);
    }

    @Override
    public Faq restoreFaqFromTrash(UUID faq_id) {
        var old_faq = faqRepository.findById(faq_id).orElseThrow();
        old_faq.setDelete(0);
        old_faq.setUpdate_date(new Date().getTime());
        return faqRepository.save(old_faq);
    }

    @Override
    public void deleteFaq(UUID faq_id) {
        var old_faq = faqRepository.findByIdDeleted(faq_id).orElseThrow();
        faqRepository.delete(old_faq);
    }
}
