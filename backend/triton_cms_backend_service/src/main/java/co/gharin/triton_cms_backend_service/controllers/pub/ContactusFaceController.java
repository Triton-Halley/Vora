package co.gharin.triton_cms_backend_service.controllers.pub;


import co.gharin.triton_cms_backend_service.dto.requests.PostContactUsMessageRequest;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.contactus.IContactusDatabaseService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/interface/contactus/")
public class ContactusFaceController {

    private final IContactusDatabaseService contactusDatabaseService;

    public ContactusFaceController(IContactusDatabaseService contactusDatabaseService) {
        this.contactusDatabaseService = contactusDatabaseService;
    }


    @PostMapping("/post-contactus-message")
    public ResponseEntity<?> post_new_message(@Valid @RequestBody PostContactUsMessageRequest contactUsMessageRequest){
        contactusDatabaseService.createContactusFormMessage(contactUsMessageRequest);
        return ResponseEntity.ok(new ResponseWithMessage("message.successfully.posted"));
    }
}
