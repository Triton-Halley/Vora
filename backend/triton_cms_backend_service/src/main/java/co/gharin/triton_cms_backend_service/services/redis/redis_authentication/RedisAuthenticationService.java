package co.gharin.triton_cms_backend_service.services.redis.redis_authentication;

import co.gharin.triton_cms_backend_service.entities.redis.Authentication;
import co.gharin.triton_cms_backend_service.services.repositories.redis_repo.IAuthenticationRepository;
import org.springframework.stereotype.Service;

@Service
public class RedisAuthenticationService implements IRedisAuthenticationService{

    private final IAuthenticationRepository authenticationRepository;

    public RedisAuthenticationService(IAuthenticationRepository authenticationRepository) {
        this.authenticationRepository = authenticationRepository;
    }

    @Override
    public Authentication addToken(Authentication authentication) {
        return authenticationRepository.save(authentication);
    }

    @Override
    public Authentication getTokenByToken(String token) {
        return authenticationRepository.findByToken(token).orElseThrow();
    }

    @Override
    public void deleteToken(String token) {
        var old_token = authenticationRepository.findByToken(token).orElseThrow();
        authenticationRepository.delete(old_token);
    }
}
