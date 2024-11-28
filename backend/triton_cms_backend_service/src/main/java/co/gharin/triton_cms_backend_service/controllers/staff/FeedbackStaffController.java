package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.UpdateFeedbackStatusRequest;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.feedback.IFeedbackDBService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/feedback")
public class FeedbackStaffController {

    private final IFeedbackDBService feedbackDBService;
    private final IUtilityFunctionsService utilityFunctionsService;
    public FeedbackStaffController(IFeedbackDBService feedbackDBService, IUtilityFunctionsService utilityFunctionsService) {
        this.feedbackDBService = feedbackDBService;
        this.utilityFunctionsService = utilityFunctionsService;
    }


    @GetMapping("/get_all")
    public ResponseEntity<?> get_all_perpage(@RequestParam(required = false) Optional<Integer> page
            , @RequestParam(required = false) Optional<Integer> length){
        var feedbacks = feedbackDBService.get_feedback_perpage(page,length);
        var result = utilityFunctionsService.getPageDetail(feedbacks);
        result.put("data" , feedbacks.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/get_one")
    public ResponseEntity<?> get_one (@RequestParam UUID id){
        var feedback = feedbackDBService.get_one_feedback(id);
        return ResponseEntity.ok(feedback);
    }

    @PutMapping("/update_feedback_status")
    public ResponseEntity<?> update_feedback_Status(@Valid @RequestBody UpdateFeedbackStatusRequest
                                                            updateFeedbackStatusRequest){
        feedbackDBService.update_feedback_status(updateFeedbackStatusRequest);
        return ResponseEntity.ok(new ResponseWithMessage("feedback.status.updated.successfully"));
    }

    @PutMapping("/move_to_trash")
    public ResponseEntity<?> move_feedback_to_trash(@RequestParam UUID id){
        feedbackDBService.move_feedback_to_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("feedback.successfully.moved.to.trash"));
    }

    @PutMapping("/restore_from_trash")
    public ResponseEntity<?> restore_feedback_from_trash(@RequestParam UUID id){
        feedbackDBService.restore_from_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("feedback.successfully.restored.from.trash"));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> delete_feedback(@RequestParam UUID id){
        feedbackDBService.delete_feedback(id);
        return ResponseEntity.ok(new ResponseWithMessage("feedback.successfully.deleted"));
    }
}
