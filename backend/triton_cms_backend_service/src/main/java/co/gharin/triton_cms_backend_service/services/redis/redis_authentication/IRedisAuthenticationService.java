package co.gharin.triton_cms_backend_service.services.redis.redis_authentication;

import co.gharin.triton_cms_backend_service.entities.redis.Authentication;

public interface IRedisAuthenticationService {
    Authentication addToken(Authentication authentication);

    Authentication getTokenByToken(String token);

    void deleteToken(String token);
}
