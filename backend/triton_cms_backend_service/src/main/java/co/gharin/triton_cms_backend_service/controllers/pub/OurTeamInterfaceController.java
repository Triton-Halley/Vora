package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.services.database.ourteam.IOurTeamDBService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
@RequestMapping("/api/v1/interface/our-team")
public class OurTeamInterfaceController {


    private final IOurTeamDBService ourTeamDBService;
    private final IUtilityFunctionsService utilityFunctionsService;

    public OurTeamInterfaceController(IOurTeamDBService ourTeamDBService, IUtilityFunctionsService utilityFunctionsService) {
        this.ourTeamDBService = ourTeamDBService;
        this.utilityFunctionsService = utilityFunctionsService;
    }


    @GetMapping("/get_all")
    public ResponseEntity<?> get_all(@RequestParam(required = false)Optional<Integer> page ,@RequestParam(required = false)Optional<Integer> length  ){
        var profiles = ourTeamDBService.get_profiles_perpage(page,length);
        var result = utilityFunctionsService.getPageDetail(profiles);
        result.put("data",profiles.toList());
        return ResponseEntity.ok(result);
    }

}
