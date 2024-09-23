package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.dto.requests.CreatePartnershipCooperationRequest;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.partnership_cooperation.IPartnerShipCooperationDBService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/interface/pcr")
public class PartnershipCooperationRequestInterfaceController {

    private final IPartnerShipCooperationDBService partnerShipCooperationDBService;

    public PartnershipCooperationRequestInterfaceController(IPartnerShipCooperationDBService partnerShipCooperationDBService) {
        this.partnerShipCooperationDBService = partnerShipCooperationDBService;
    }

    @PostMapping("/create")
    public ResponseEntity<?> create(@Valid @RequestBody CreatePartnershipCooperationRequest request){
        partnerShipCooperationDBService.createApplication(request);
        return  ResponseEntity.ok(new ResponseWithMessage("partnership.or.cooperation.request.register.successfully"));
    }
}
