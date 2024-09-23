package co.gharin.triton_cms_backend_service.services.redis.redis_reset_password;

import co.gharin.triton_cms_backend_service.entities.redis.ResetPassword;

import java.util.List;

public interface IRedisResetPasswordService {

    ResetPassword addToken(ResetPassword resetPassword);

    ResetPassword getTokenByToken(String token);

    Iterable<ResetPassword> getTokens();

    void deleteToken(String token);
}
