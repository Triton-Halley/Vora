package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessageAndData;
import co.gharin.triton_cms_backend_service.services.database.contactus.IContactusDatabaseService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/contactus")
public class ContactusController {

    private final IContactusDatabaseService contactusDatabaseService;

    private final IUtilityFunctionsService utilityFunctionsService;
    public ContactusController(IContactusDatabaseService contactusDatabaseService, IUtilityFunctionsService utilityFunctionsService) {
        this.contactusDatabaseService = contactusDatabaseService;
        this.utilityFunctionsService = utilityFunctionsService;
    }


    @GetMapping("/get-all")
    public ResponseEntity<?> getAllContactusForm(@RequestParam(required = false) Optional<Integer> page, @RequestParam(required = false) Optional<Integer> length){
        var contactusList = contactusDatabaseService.getContactusFormPerpage(page, length);
        var result =utilityFunctionsService.getPageDetail(contactusList);
        result.put("data",contactusList.toList());
        return ResponseEntity.ok(result);
    }
    @GetMapping("/get-one")
    public ResponseEntity<?> getContactusFormById(@RequestParam UUID contactus_id){
        var contactus = contactusDatabaseService.getContactusByIdNotDeleted(contactus_id);
        return ResponseEntity.ok(contactus);
    }

    @PutMapping("/move-to-trash")
    public ResponseEntity<?> moveContactusToTrash(@RequestParam(required = true) UUID contactus_id){
        contactusDatabaseService.moveContactusToTrash(contactus_id);
        return ResponseEntity.ok(new ResponseWithMessage("contactForm.successfully.moved.to.trashed"));
    }
    @PutMapping("/restore-from-trash")
    public ResponseEntity<?> restoreContactusFromTrash(@RequestParam(required = true) UUID contactus_id){
        contactusDatabaseService.restoreContactusFromTrash(contactus_id);
        return ResponseEntity.ok(new ResponseWithMessage("contactForm.successfully.restored.from.trashed"));
    }
    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteContactus(@RequestParam(required = true) UUID contactus_id){
        contactusDatabaseService.deleteContactus(contactus_id);
        return ResponseEntity.ok(new ResponseWithMessage("contactForm.successfully.deleted"));
    }

}
