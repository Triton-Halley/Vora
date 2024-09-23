package co.gharin.triton_cms_backend_service.services.reset_password;

import co.gharin.triton_cms_backend_service.entities.User;
import co.gharin.triton_cms_backend_service.entities.redis.ResetPassword;
import co.gharin.triton_cms_backend_service.services.mail.IMailService;
import co.gharin.triton_cms_backend_service.services.random_string.IGenerateRandomStringService;
import co.gharin.triton_cms_backend_service.services.redis.redis_reset_password.IRedisResetPasswordService;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.security.Key;
import java.util.UUID;

@Service
@Slf4j
public class ResetPasswordService implements IResetPasswordService {
    private static final Logger logger = LoggerFactory.getLogger(ResetPasswordService.class);
    private final IRedisResetPasswordService redisResetPasswordService;
    private final IGenerateRandomStringService randomStringService;
    private final String web_app_domain;
    private final IMailService mailService;


    public ResetPasswordService(IRedisResetPasswordService redisResetPasswordService, IGenerateRandomStringService randomStringService , @Value("${webapp_url}") String web_app_domain, IMailService mailService) {
        this.redisResetPasswordService = redisResetPasswordService;
        this.randomStringService = randomStringService;
        this.web_app_domain = web_app_domain;
        this.mailService = mailService;
    }

    @Override
    public void resetPassword(User user) {
        ResetPassword newToken = new ResetPassword(UUID.randomUUID().toString(),user.getEmail(),randomStringService.generate(256));
        var token = redisResetPasswordService.addToken(newToken);
        var url = web_app_domain +"/forget-password/"+ token.getToken();
        String  message = String.format("Hi %s ! \n\n Trouble accessing to CMS ? No problem, we're here to help. click on link below to reset your password. The link is valid for 2 hours \n\n %s",user.getName(),url);
        mailService.sendEmail(user.getEmail(), "Reset Password" , message);
        logger.info("Reset Password token generate for user %s and email sent".formatted(user.getEmail()));
    }

    @Override
    public String getEmailFromToken(String token) {
        var resetPassword  =redisResetPasswordService.getTokenByToken(token);
        if (resetPassword != null) {
            return resetPassword.getEmail();
        }
        return null;
    }

    @Override
    public boolean validateToken(String token) {
        var resetPassword  =redisResetPasswordService.getTokenByToken(token);
        return  resetPassword != null ;
    }

    @Override
    public void deleteToken(String token) {
        redisResetPasswordService.deleteToken(token);
    }

}
