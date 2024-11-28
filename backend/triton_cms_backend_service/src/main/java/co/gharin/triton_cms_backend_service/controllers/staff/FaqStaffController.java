package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.CreateFaqRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateFaqRequest;
import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.faq.IFaqDatabaseService;
import co.gharin.triton_cms_backend_service.services.utility.UtilityFunctions;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/faq/")
public class FaqStaffController {

    private final IFaqDatabaseService faqDatabaseService;
    private final UtilityFunctions utilityFunctions;

    public FaqStaffController(IFaqDatabaseService faqDatabaseService, UtilityFunctions utilityFunctions) {
        this.faqDatabaseService = faqDatabaseService;
        this.utilityFunctions = utilityFunctions;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createFaq(@Valid @RequestBody CreateFaqRequest createFaqRequest) {
        faqDatabaseService.createFaq(createFaqRequest);
        return ResponseEntity.ok(new ResponseWithMessage("FAQ.created.successfully"));
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getAll(@RequestParam(required = false) Optional<Integer> page) {
        var faqs = faqDatabaseService.getFaqPerPages(page);
        var result = utilityFunctions.getPageDetail(faqs);
        result.put("data",faqs.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/get-one")
    public ResponseEntity<?> getOne(@RequestParam UUID faq_id) {
        var faq = faqDatabaseService.getFaqById(faq_id);
        return ResponseEntity.ok(faq);
    }

    @PutMapping("/update")
    public ResponseEntity<?> update(@Valid @RequestBody UpdateFaqRequest updateFaqRequest,
                                    @RequestParam UUID faq_id) {
        faqDatabaseService.updateFaq(faq_id, updateFaqRequest);
        return ResponseEntity.ok(new ResponseWithMessage("FAQ.updated.successfully"));
    }

    @PutMapping("/move-to-trash")
    public ResponseEntity<?> moveToTrash(@RequestParam UUID faq_id) {
        faqDatabaseService.moveFaqToTrash(faq_id);
        return ResponseEntity.ok(new ResponseWithMessage("FAQ.move.to.trash.successfully"));
    }

    @PutMapping("/restore-from-trash")
    public ResponseEntity<?> restoreFromTrash(@RequestParam UUID faq_id) {
        faqDatabaseService.restoreFaqFromTrash(faq_id);
        return ResponseEntity.ok(new ResponseWithMessage("FAQ.restore.from.trash.successfully"));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> delete(@RequestParam UUID faq_id) {
        faqDatabaseService.deleteFaq(faq_id);
        return ResponseEntity.ok(new ResponseWithMessage("FAQ.deleted.from.trash.successfully"));
    }
}
