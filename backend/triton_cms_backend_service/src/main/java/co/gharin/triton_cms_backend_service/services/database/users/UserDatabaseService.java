package co.gharin.triton_cms_backend_service.services.database.users;

import co.gharin.triton_cms_backend_service.dto.requests.SigninRequest;
import co.gharin.triton_cms_backend_service.dto.requests.SignupRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateUserRequest;
import co.gharin.triton_cms_backend_service.entities.User;
import co.gharin.triton_cms_backend_service.exceptions.DuplicateUserException;
import co.gharin.triton_cms_backend_service.exceptions.UserNotFoundException;
import co.gharin.triton_cms_backend_service.services.repositories.IUserRepository;
import co.gharin.triton_cms_backend_service.services.password.PasswordHashingService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserDatabaseService implements IUserDatabaseService{

    private final IUserRepository userRepository;

    private final PasswordHashingService passwordHashingService;
    public UserDatabaseService(IUserRepository userRepository, PasswordHashingService passwordHashingService) {
        this.userRepository = userRepository;
        this.passwordHashingService = passwordHashingService;
    }

    @Transactional(rollbackFor = Throwable.class)
    public User registerUser(SignupRequest newUser){
        var old_user = userRepository.findByEmail(newUser.getEmail());
        if(old_user.isPresent()){
            throw new DuplicateUserException("This email already taken");
        }
        User user = new User(UUID.randomUUID(),newUser.getName(), passwordHashingService.hashPassword(newUser.getPassword()),
                newUser.getEmail(), newUser.getRole(), newUser.getStatus() , new Date().getTime(),new Date().getTime(),0);
        return userRepository.save(user);
    }

    @Transactional(rollbackFor = Throwable.class)
    public User signinUser(SigninRequest signinRequest){
        var user = userRepository.findByEmailNotDeleted(signinRequest.getEmail()).orElse(null);
        if (user != null){
            boolean isPasswordMatch =passwordHashingService.checkPassword(signinRequest.getPassword(),user.getPassword());
            if (isPasswordMatch){
                return user;
            }
            return null;
        }
        return null;
    }

    @Transactional(rollbackFor = Throwable.class)
    public User getUserByEmail(String email){
        var user = userRepository.findByEmailNotDeleted(email).orElse(null);
        if(user != null){
            return user;
        }
        throw new UserNotFoundException("User not Found ");
    }

    @Transactional(rollbackFor = Throwable.class)
    public Page<User> getUserPerPage(Optional<Integer> page){
        return userRepository.findAllNotDeleted(PageRequest.of(page.orElse(0),8));
    }

    @Transactional(rollbackFor = Throwable.class)
    public User getUserById(UUID user_id){
        return userRepository.findByIdNotDeleted(user_id).orElseThrow();
    }


    @Transactional(rollbackFor = Throwable.class)
    public User updateUser(UUID user_id , UpdateUserRequest updateUserRequest){
        var old_user = userRepository.findByIdNotDeleted(user_id).orElseThrow();

        if(updateUserRequest.getName() !=null){
            old_user.setName(updateUserRequest.getName());
        }
        if(updateUserRequest.getEmail() !=null){
            old_user.setEmail(updateUserRequest.getEmail());
        }
        if(updateUserRequest.getRole() !=null){
            old_user.setRole(updateUserRequest.getRole());
        }
        if(updateUserRequest.getStatus() == 0 ||updateUserRequest.getStatus() == 1 ){
            old_user.setStatus(updateUserRequest.getStatus());
        }
        return userRepository.save(old_user);
    }

    @Override
    public void updatePassword(UUID user_id, String newPassword) {
        var old_user = userRepository.findByIdNotDeleted(user_id).orElseThrow();
        old_user.setPassword(passwordHashingService.hashPassword(newPassword));
        old_user.setUpdate_date(new Date().getTime());
        userRepository.save(old_user);
    }

    @Transactional(rollbackFor = Throwable.class)
    public void deleteUser(UUID user_id){
        userRepository.findByIdAndDeleted(user_id).orElseThrow();
        userRepository.deleteById(user_id);
    }

    @Transactional(rollbackFor = Throwable.class)
    public void moveUserToTrash(UUID user_id){
        var old_user = userRepository.findByIdNotDeleted(user_id).orElseThrow();
        old_user.setDeleted(1);
        old_user.setUpdate_date(new Date().getTime());
        userRepository.save(old_user);
    }

    @Override
    public void restoreUserFromTrash(UUID user_id) {
        var old_user = userRepository.findByIdAndDeleted(user_id).orElseThrow();
        old_user.setDeleted(0);
        old_user.setUpdate_date(new Date().getTime());
        userRepository.save(old_user);
    }
}
