package co.gharin.triton_cms_backend_service.services.database.users;

import co.gharin.triton_cms_backend_service.dto.requests.SigninRequest;
import co.gharin.triton_cms_backend_service.dto.requests.SignupRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateUserRequest;
import co.gharin.triton_cms_backend_service.entities.User;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;

public interface IUserDatabaseService {

    User registerUser(SignupRequest newUser);

    User signinUser(SigninRequest signinRequest);

    User getUserByEmail(String email);

    Page<User> getUserPerPage(Optional<Integer> page);

    User getUserById(int user_id);

    User updateUser(int user_id, UpdateUserRequest updateUserRequest);

    void updatePassword(int user_id , String newPassword);
    void deleteUser(int user_id);

    void moveUserToTrash(int user_id);

    void restoreUserFromTrash(int user_id);
}
