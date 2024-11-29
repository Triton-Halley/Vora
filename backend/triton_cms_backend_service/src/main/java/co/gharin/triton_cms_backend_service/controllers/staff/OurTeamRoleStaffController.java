package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.article.CreateOurTeamRole;
import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessageAndData;
import co.gharin.triton_cms_backend_service.services.database.ourteamrole.IOurTeamRoleDBService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/our-team-role")
public class OurTeamRoleStaffController {

    private final IOurTeamRoleDBService ourTeamRoleDBService;

    private final IUtilityFunctionsService utilityFunctionsService;

    public OurTeamRoleStaffController(IOurTeamRoleDBService ourTeamRoleDBService, IUtilityFunctionsService iUtilityFunctionsService) {
        this.ourTeamRoleDBService = ourTeamRoleDBService;
        this.utilityFunctionsService = iUtilityFunctionsService;
    }

    @PostMapping("/create")
    private ResponseEntity<?> create_role(@Valid @RequestBody CreateOurTeamRole createOurTeamRole){
        ourTeamRoleDBService.create_role(createOurTeamRole);
        return ResponseEntity.ok(new ResponseWithMessage("role.created.successfully"));
    }
    @GetMapping("/get_all")
    private ResponseEntity<?> get_all_role_perpage(@RequestParam(required = false) Optional<Integer> page , @RequestParam(required = false) Optional<Integer> length){
        var roles = ourTeamRoleDBService.get_role_perpage(page, length);
        var result = utilityFunctionsService.getPageDetail(roles);
        result.put("data",roles.toList());
        return ResponseEntity.ok(result);
    }
    @GetMapping("/get_all_roles")
    private ResponseEntity<?> get_all_roles(){
        var roles = ourTeamRoleDBService.get_roles();
        return ResponseEntity.ok(new DefaultResponse(roles));
    }
    @GetMapping("/get_one")
    private ResponseEntity<?> get_one_role(@RequestParam UUID id){
        var role =ourTeamRoleDBService.get_role_by_id(id);
        return ResponseEntity.ok(role);
    }
    @PutMapping("/update")
    private ResponseEntity<?> update_role(@RequestParam UUID id ,@Valid @RequestBody CreateOurTeamRole createOurTeamRole){
        var update = ourTeamRoleDBService.update_role(id, createOurTeamRole);
        return ResponseEntity.ok(new ResponseWithMessageAndData("role.updated.successfully",update ));
    }
    @PutMapping("/move_to_trash")
    private ResponseEntity<?> move_role_to_trash(@RequestParam UUID id){
        ourTeamRoleDBService.move_role_to_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("role.moved.to.trash.successfully"));
    }@PutMapping("/restore_from_trash")
    private ResponseEntity<?> restore_role_from_trash(@RequestParam UUID id){
        ourTeamRoleDBService.restore_role_from_trash(id);
        return ResponseEntity.ok(new ResponseWithMessage("role.restored.from.trash.successfully"));
    }@DeleteMapping("/delete")
    private ResponseEntity<?> delete_role(@RequestParam UUID id){
        ourTeamRoleDBService.delete_deleted_role(id);
        return ResponseEntity.ok(new ResponseWithMessage("role.deleted.successfully"));
    }




}
