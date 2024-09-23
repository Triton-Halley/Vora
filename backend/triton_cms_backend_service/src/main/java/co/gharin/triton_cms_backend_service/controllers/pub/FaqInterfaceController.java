package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.services.database.faq.IFaqDatabaseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
@RequestMapping("/api/v1/interface/faq")
public class FaqInterfaceController {

    private final IFaqDatabaseService faqDatabaseService;


    public FaqInterfaceController(IFaqDatabaseService faqDatabaseService) {
        this.faqDatabaseService = faqDatabaseService;
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getAll(){
        var faqs = faqDatabaseService.getFaqs();
        return ResponseEntity.ok(new DefaultResponse(faqs));
    }
}
