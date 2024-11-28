package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.CreatePartnershipCooperationRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdatePartnershipApplicationStatus;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.partnership_cooperation.IPartnerShipCooperationDBService;
import co.gharin.triton_cms_backend_service.services.utility.UtilityFunctions;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/pcr")
public class PartnershipCooperationRequestStaffController {


    private final IPartnerShipCooperationDBService partnerShipCooperationDBService;

    private final UtilityFunctions utilityFunctions;
    public PartnershipCooperationRequestStaffController(IPartnerShipCooperationDBService partnerShipCooperationDBService, UtilityFunctions utilityFunctions) {
        this.partnerShipCooperationDBService = partnerShipCooperationDBService;
        this.utilityFunctions = utilityFunctions;
    }

    @GetMapping("/get_all")
    public ResponseEntity<?> getApplications(@RequestParam(required = false) Optional<Integer> page
            , @RequestParam(required = false) Optional<Integer> length){
        var requests = partnerShipCooperationDBService.getApplicationPerPage(page, length);
        var result = utilityFunctions.getPageDetail(requests);
        result.put("data",requests.toList());
        return  ResponseEntity.ok(result);
    }

    @GetMapping("/get_one")
    public ResponseEntity<?> getApplicationById(@RequestParam UUID id){
        var result = partnerShipCooperationDBService.getApplication(id);
        return ResponseEntity.ok(result);
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateApplication(@RequestParam UUID id , @Valid @RequestBody CreatePartnershipCooperationRequest
                                                           partnershipCooperationRequest){
        var result = partnerShipCooperationDBService.updateApplication(id , partnershipCooperationRequest);
        return ResponseEntity.ok(result);
    }
    @PutMapping("/update_status")
    public ResponseEntity<?> updateApplicationStatus(@RequestParam UUID id , @RequestBody UpdatePartnershipApplicationStatus
            partnershipCooperationRequest){
        partnerShipCooperationDBService.updateApplicationStatus(id , partnershipCooperationRequest);
        return ResponseEntity.ok(new ResponseWithMessage("application.status.updated.successfully"));
    }
    @PutMapping("/move_to_trash")
    public ResponseEntity<?> moveApplicationToTrash(@RequestParam UUID id){
        partnerShipCooperationDBService.moveApplicationToTrash(id);
        return ResponseEntity.ok(new ResponseWithMessage("move.Application.to.trash.successfully"));
    }
    @PutMapping("/restore_from_trash")
    public ResponseEntity<?> restoreApplicationFromTrash(@RequestParam UUID id){
        partnerShipCooperationDBService.restoreApplicationFromTrash(id);
        return ResponseEntity.ok(new ResponseWithMessage("restore.Application.from.trash.successfully"));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteApplication(@RequestParam UUID id){
        partnerShipCooperationDBService.deleteApplication(id);
        return ResponseEntity.ok(new ResponseWithMessage("delete.Application.successfully"));
    }


}
