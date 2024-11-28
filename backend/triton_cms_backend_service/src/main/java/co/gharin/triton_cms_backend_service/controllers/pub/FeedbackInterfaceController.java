package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.dto.requests.CreateFeedbackRequest;
import co.gharin.triton_cms_backend_service.dto.requests.ForgetTrackingFeedbackCodeRequest;
import co.gharin.triton_cms_backend_service.dto.requests.TrackingFeedbackRequest;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.feedback.IFeedbackDBService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/interface/feedback")
public class FeedbackInterfaceController {

    private final IFeedbackDBService feedbackDBService;

    public FeedbackInterfaceController(IFeedbackDBService feedbackDBService) {
        this.feedbackDBService = feedbackDBService;
    }

    @PostMapping("/create")
    public ResponseEntity<?> create (@Valid @RequestBody CreateFeedbackRequest feedbackRequest){
        feedbackDBService.create_feedback(feedbackRequest);
        return ResponseEntity.ok(new ResponseWithMessage("feedback.request.created.successfully"));
    }


//    @PostMapping("/tracking_feedback")
//    public ResponseEntity<?> tracking_feedback_request(@Valid @RequestBody TrackingFeedbackRequest trackingFeedbackRequest){
//
//        //TODO
//        return ResponseEntity.ok(null);
//    }

//    public ResponseEntity<?> forget_tracking_feedback_code(@Valid @RequestBody
//                                                           ForgetTrackingFeedbackCodeRequest
//                                                                   forgetTrackingFeedbackCodeRequest){
////        TODO
//
//        return ResponseEntity.ok(null);
//    }


}
