package co.gharin.triton_cms_backend_service.jwt;

import co.gharin.triton_cms_backend_service.entities.User;
import co.gharin.triton_cms_backend_service.entities.redis.Authentication;
import co.gharin.triton_cms_backend_service.services.redis.redis_authentication.IRedisAuthenticationService;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.security.Key;
import java.util.*;


@Component
public class JwtUtils {
    private static final Logger logger = LoggerFactory.getLogger(JwtUtils.class);

    @Value("${spring.app.jwtSecret}")
    private String jwtSecret;

    @Value("${spring.app.jwtExpiration}")
    private int jwtExpiration;

    private final IRedisAuthenticationService redisAuthenticationService;

    public JwtUtils(IRedisAuthenticationService redisAuthenticationService) {
        this.redisAuthenticationService = redisAuthenticationService;
    }

    public String getJwtFromCookie(HttpServletRequest request){
        if(request.getCookies() == null) return null;
        var tokenCookie = Arrays.stream(request.getCookies()).filter(cookie -> Objects.equals(cookie.getName(), "token")).findFirst();
        if(tokenCookie.isEmpty()){
            return null;
        }
        String bearerToken = tokenCookie.get().getValue();
        logger.debug("getJwtFromHeader() -> Authorization Header: {}",bearerToken);
        return bearerToken;
    }

    public String generateTokenFromEmail(User user , String usage){
        String email = user.getEmail();
        var token = Jwts.builder()
                .subject(email)
                .claim("usage",usage)
                .issuedAt(new Date())
                .expiration(new Date((new Date()).getTime() + jwtExpiration))
                .signWith(key())
                .compact();
        redisAuthenticationService.addToken(new Authentication(UUID.randomUUID().toString() , email , token));
        return token;
    }

    public String getEmailFromJwtToken(String token) {
        return Jwts.parser().verifyWith((SecretKey) key()).build().parseSignedClaims(token)
                .getPayload().getSubject();
    }

    private Key key(){
        return Keys.hmacShaKeyFor(Decoders.BASE64.decode(jwtSecret));
    }

    public boolean validateJwtToken(String authToken){
        try {
            Jwts.parser().verifyWith((SecretKey) key()).build().parseSignedClaims(authToken);
            redisAuthenticationService.getTokenByToken(authToken);
            return  true;
        }catch (MalformedJwtException e){
            logger.error("Invalid JWT token: {}" , e.getMessage());
        }
        catch (ExpiredJwtException e) {
            logger.error("JWT token is expired: {}" , e.getMessage());
        }
        catch (UnsupportedJwtException e) {
            logger.error("Jwt token is unSupported: {}" , e.getMessage());
        }
        catch (IllegalArgumentException e){
            logger.error("JWt Claims string is empty: {}", e.getMessage());
        }
        catch (NoSuchElementException e){
            logger.error("token not exist in redis cache : {}", e.getMessage());
        }
        return false;
    }

    public boolean removeJwtToken(String authToken){
        try{
            redisAuthenticationService.deleteToken(authToken);
            return true;
        }catch (NoSuchElementException e){
            logger.error("token not exist in redis cache : {}", e.getMessage());
        }
        return false;
    }
}
