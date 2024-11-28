package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.ChangePasswordRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateUserRequest;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessageAndData;
import co.gharin.triton_cms_backend_service.entities.User;
import co.gharin.triton_cms_backend_service.exceptions.LoginUserCanNotDeleteHimSelfException;
import co.gharin.triton_cms_backend_service.jwt.JwtUtils;
import co.gharin.triton_cms_backend_service.services.database.users.IUserDatabaseService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/users/")
public class UserController {

    private final IUserDatabaseService userDatabaseService;

    private final IUtilityFunctionsService utilityFunctionsService;

    private final JwtUtils jwtUtils;
    public UserController(IUserDatabaseService userDatabaseService, IUtilityFunctionsService utilityFunctionsService, JwtUtils jwtUtils) {
        this.userDatabaseService = userDatabaseService;
        this.utilityFunctionsService = utilityFunctionsService;
        this.jwtUtils = jwtUtils;
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getAllUser(@RequestParam(required = false) Optional<Integer> page) {
        var users = userDatabaseService.getUserPerPage(page);
        var result = utilityFunctionsService.getPageDetail(users);
        result.put("data", users.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/get-one")
    public ResponseEntity<?> getOne(@RequestParam UUID user_id){
        var user = userDatabaseService.getUserById(user_id);
        return ResponseEntity.ok(user);
    }

    @PutMapping("/update")
    public ResponseEntity<ResponseWithMessageAndData> update(@RequestParam UUID user_id , @Valid @RequestBody UpdateUserRequest updateUserRequest , HttpServletRequest request){
        var token = jwtUtils.getJwtFromCookie(request);
        var userEmail = jwtUtils.getEmailFromJwtToken(token);
        var user = userDatabaseService.getUserByEmail(userEmail);
        if(user.getId() == user_id && updateUserRequest.getStatus() == 0){
            throw new LoginUserCanNotDeleteHimSelfException("Logged in user cannot make him self in active");
        }
        var updated_user = userDatabaseService.updateUser(user_id,updateUserRequest);
        return ResponseEntity.ok(new ResponseWithMessageAndData("user.updated.successfully",updated_user));
    }

    @PutMapping("/move-to-trash")
    public ResponseEntity<ResponseWithMessage> moveToTrash(@RequestParam UUID user_id , HttpServletRequest request){
        var token = jwtUtils.getJwtFromCookie(request);
        var userEmail = jwtUtils.getEmailFromJwtToken(token);
        var user = userDatabaseService.getUserByEmail(userEmail);
        if(user.getId() == user_id){
            throw new LoginUserCanNotDeleteHimSelfException("Logged in user cannot delete him self");
        }
        userDatabaseService.moveUserToTrash(user_id);
        return ResponseEntity.ok(new ResponseWithMessage("user.moved.to.trash.successfully"));
    }
    @PutMapping("/restore-from-trash")
    public ResponseEntity<ResponseWithMessage> restoreFromTrash(@RequestParam UUID user_id){
        userDatabaseService.restoreUserFromTrash(user_id);
        return ResponseEntity.ok(new ResponseWithMessage("user.restore.from.trash.successfully"));
    }


    @PutMapping("/change-password")
    public void changePassword(@RequestBody ChangePasswordRequest passwordRequest , HttpServletRequest request){
        var token = jwtUtils.getJwtFromCookie(request);
        var userEmail = jwtUtils.getEmailFromJwtToken(token);
        var user = userDatabaseService.getUserByEmail(userEmail);
        userDatabaseService.updatePassword(user.getId(),passwordRequest.getPassword());
    }




    @DeleteMapping("/delete")
    public ResponseEntity<ResponseWithMessage> delete(@RequestParam UUID user_id , HttpServletRequest request){
        var token = jwtUtils.getJwtFromCookie(request);
        var userEmail = jwtUtils.getEmailFromJwtToken(token);
        var user = userDatabaseService.getUserByEmail(userEmail);
        if(user.getId() == user_id){
            throw new LoginUserCanNotDeleteHimSelfException("Logged in user cannot delete him self");
        }
        userDatabaseService.deleteUser(user_id);
        return ResponseEntity.ok(new ResponseWithMessage("user.deleted.successfully"));
    }
}
