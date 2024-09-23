package co.gharin.triton_cms_backend_service.services.reset_password;

import co.gharin.triton_cms_backend_service.entities.User;

public interface IResetPasswordService {

    void resetPassword(User user);

    String getEmailFromToken(String token);

    boolean validateToken(String token);

    void deleteToken(String token);
}
