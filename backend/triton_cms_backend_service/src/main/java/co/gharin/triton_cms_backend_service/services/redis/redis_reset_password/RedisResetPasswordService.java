package co.gharin.triton_cms_backend_service.services.redis.redis_reset_password;

import co.gharin.triton_cms_backend_service.entities.redis.ResetPassword;
import co.gharin.triton_cms_backend_service.repositories.redis_repo.IResetPasswordRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RedisResetPasswordService implements IRedisResetPasswordService{

    private final IResetPasswordRepository resetPasswordRepository;

    public RedisResetPasswordService(IResetPasswordRepository resetPasswordRepository) {
        this.resetPasswordRepository = resetPasswordRepository;
    }

    @Override
    public ResetPassword addToken(ResetPassword resetPassword) {
        return  resetPasswordRepository.save(resetPassword);
    }

    @Override
    public ResetPassword getTokenByToken(String token)
    {
        return resetPasswordRepository.findByToken(token).orElse(null);
    }

    @Override
    public Iterable<ResetPassword> getTokens() {
        return resetPasswordRepository.findAll();
    }

    @Override
    public void deleteToken(String token) {
        resetPasswordRepository.findByToken(token).ifPresent(resetPasswordRepository::delete);
    }
}
