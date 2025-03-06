package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.dto.requests.ChangePasswordRequest;
import co.gharin.triton_cms_backend_service.dto.requests.SigninRequest;
import co.gharin.triton_cms_backend_service.dto.requests.ValidateEmailRequest;
import co.gharin.triton_cms_backend_service.dto.responses.LoginResponse;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.exceptions.InvalidTokenException;
import co.gharin.triton_cms_backend_service.jwt.JwtUtils;
import co.gharin.triton_cms_backend_service.services.database.users.UserDatabaseService;
import co.gharin.triton_cms_backend_service.services.redis.redis_reset_password.IRedisResetPasswordService;
import co.gharin.triton_cms_backend_service.services.reset_password.IResetPasswordService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/interface/auth/")
@Slf4j
public class AuthenticationController {

    private static final Logger logger = LoggerFactory.getLogger(AuthenticationController.class);

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private UserDatabaseService userDatabaseService;

    private final IResetPasswordService resetPasswordService;


    private final int tokenAge;

    public AuthenticationController(IResetPasswordService resetPasswordService, @Value("${spring.app.jwtExpiration}") int tokenAge) {
        this.resetPasswordService = resetPasswordService;
        this.tokenAge = tokenAge;
    }

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody SigninRequest signinRequest, HttpServletResponse response , HttpServletRequest request) {
        Authentication authentication;

        try {
            var user = userDatabaseService.signinUser(signinRequest);
            if (user == null) {
                throw new BadCredentialsException("Email or Password is Wrong");
            }
            String jwtToken = jwtUtils.generateTokenFromEmail(user, "signin");
            Cookie cookie = new Cookie("token", jwtToken);
            cookie.setPath("/");
            cookie.setSecure(true);
            cookie.setHttpOnly(true);
            cookie.setDomain("miladlab.com");
            cookie.setAttribute("sameSite","None");
            response.addCookie(cookie);

            return ResponseEntity.ok(new ResponseWithMessage("signin.successfully"));

        } catch (BadCredentialsException exception) {
            Map<String, Object> map = new HashMap<>();
            map.put("message", exception.getMessage());
            map.put("status", 401);
            return new ResponseEntity<Object>(map, HttpStatus.UNAUTHORIZED);
        }
    }

    @GetMapping("/check-auth")
    public void checkAuth(HttpServletRequest request) {
        var token = jwtUtils.getJwtFromCookie(request);
        var isValid = jwtUtils.validateJwtToken(token);
        if (!isValid) {
            throw new InvalidTokenException("token is invalid");
        }
    }

    //    validate a user email address then send a link via token to user email
    // another endpoint validated user token and change password
    @PostMapping("/forget-password")
    public void validateEmail(@RequestBody ValidateEmailRequest validateEmailRequest) {
        try {
            var user = userDatabaseService.getUserByEmail(validateEmailRequest.getEmail());
            resetPasswordService.resetPassword(user);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
    }


    @GetMapping("/check-change-password-token/{token}")
    public ResponseEntity<?> checkChangePasswordToken(@PathVariable String token, HttpServletResponse response) {
        boolean isTokenValid = resetPasswordService.validateToken(token);
        if (isTokenValid) {
            return ResponseEntity.ok(null);
        }
        throw new InvalidTokenException("Invalid Token");
    }

    @PutMapping("/change-password/{token}")
    public ResponseEntity<?> changePassword(@PathVariable String token, @RequestBody ChangePasswordRequest passwordRequest) {
        boolean isTokenValid = resetPasswordService.validateToken(token);
        if (isTokenValid) {
            var userEmail = resetPasswordService.getEmailFromToken(token);
            var user = userDatabaseService.getUserByEmail(userEmail);
            userDatabaseService.updatePassword(user.getId(), passwordRequest.getPassword());
            resetPasswordService.deleteToken(token);
            return ResponseEntity.ok(null);
        }
        throw new InvalidTokenException("Invalid Token");
    }

    @GetMapping("/signout")
    public ResponseEntity<?> signout(HttpServletRequest request , HttpServletResponse response){
        var token = jwtUtils.getJwtFromCookie(request);
        var isValid = jwtUtils.validateJwtToken(token);
        Cookie cookie = new Cookie("token","");
        cookie.setPath("/");
        cookie.setMaxAge(0);
        cookie.setSecure(true);
        cookie.setHttpOnly(true);
        cookie.setDomain("localhost");
        cookie.setAttribute("sameSite","None");
        response.addCookie(cookie);
        if(isValid){
             jwtUtils.removeJwtToken(token);
             return ResponseEntity.ok(new ResponseWithMessage("signout.successfully"));
        }
        return ResponseEntity.ok(new ResponseWithMessage("token is invalid or already expired"));
    }
}
