package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.CreateOurTeamProfileRequest;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessageAndData;
import co.gharin.triton_cms_backend_service.services.database.ourteam.IOurTeamDBService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/our-team")
public class OurTeamStaffController {

    private final IOurTeamDBService ourTeamDBService;
    private final IUtilityFunctionsService utilityFunctionsService;

    public OurTeamStaffController(IOurTeamDBService ourTeamDBService, IUtilityFunctionsService utilityFunctionsService) {
        this.ourTeamDBService = ourTeamDBService;
        this.utilityFunctionsService = utilityFunctionsService;
    }


    @PostMapping("/create")
    public ResponseEntity<?> create_ourTeam_profile(@Valid @RequestBody CreateOurTeamProfileRequest ourTeamProfileRequest){
        var profile = ourTeamDBService.create_profile(ourTeamProfileRequest);
        return ResponseEntity.ok(new ResponseWithMessageAndData("profile.created.successfully",profile));
    }

    @GetMapping("/get_all")
    public ResponseEntity<?> get_all_perpage(@RequestParam(required = false) Optional<Integer> page , @RequestParam(required = false) Optional<Integer> length){
        var profiles = ourTeamDBService.get_profiles_perpage(page,length);
        var result = utilityFunctionsService.getPageDetail(profiles);
        result.put("data",profiles.toList());
        return ResponseEntity.ok(result);
    }


    @GetMapping("/get_one")
    public ResponseEntity<?> get_one(@RequestParam UUID id){
        var profile = ourTeamDBService.get_profile_by_id(id);
        return ResponseEntity.ok(profile);
    }


    @PutMapping("/update")
    public ResponseEntity<?> update_ourTeam(@RequestParam UUID id ,
                                            @RequestBody CreateOurTeamProfileRequest ourTeamProfileRequest){
        var update = ourTeamDBService.update_profile(id, ourTeamProfileRequest);
        return ResponseEntity.ok(new ResponseWithMessageAndData("profile.updated.successfully",update));
    }


    @PutMapping("/move_to_trash")
    public ResponseEntity<?> move_profile_to_trash(@RequestParam UUID id){
        ourTeamDBService.move_profile_to_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("profile.moved.to.trash"));
    }

    @PutMapping("/restore_from_trash")
    public ResponseEntity<?> restore_profile_from_trash(@RequestParam UUID id){
        ourTeamDBService.restore_profile_from_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("profile.restored.from.trash"));
    }

        @DeleteMapping("/delete")
    public ResponseEntity<?> delete_profile_from_trash(@RequestParam UUID id){
        ourTeamDBService.delete_deleted_profile(id);
        return ResponseEntity.ok(new ResponseWithMessage("profile.deleted.from.trash"));
    }

}
