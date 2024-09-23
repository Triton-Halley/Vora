package co.gharin.triton_cms_backend_service.services.password;

import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

@Service
public class PasswordHashingService {

    public String hashPassword (String password){
        return BCrypt.hashpw(password , BCrypt.gensalt());
    }
    public boolean checkPassword(String password , String hashedPassword){
        return BCrypt.checkpw(password,hashedPassword);
    }

}
