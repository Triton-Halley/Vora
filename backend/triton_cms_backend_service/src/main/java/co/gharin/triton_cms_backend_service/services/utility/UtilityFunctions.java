package co.gharin.triton_cms_backend_service.services.utility;

import co.gharin.triton_cms_backend_service.dto.responses.PageDetail;
import co.gharin.triton_cms_backend_service.entities.User;
import co.gharin.triton_cms_backend_service.jwt.JwtUtils;
import co.gharin.triton_cms_backend_service.services.database.users.UserDatabaseService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class UtilityFunctions implements IUtilityFunctionsService {

    @Autowired
    private JwtUtils jwtUtils;

    private final UserDatabaseService userDatabaseService;

    public UtilityFunctions(UserDatabaseService userDatabaseService) {

        this.userDatabaseService = userDatabaseService;
    }

    public User getUserFromToken(HttpServletRequest request){
        var token = jwtUtils.getJwtFromCookie(request);
        var userEmail = jwtUtils.getEmailFromJwtToken(token);
        return userDatabaseService.getUserByEmail(userEmail);
    }

    public Map<String , Object> getPageDetail(Page<?> entities){
        Map<String, Object> result = new HashMap<>();
        result.put("meta", new HashMap<>(){{
            put("page",new PageDetail(entities.getNumber() ,entities.getTotalPages()
                    ,entities.getTotalElements() ,entities.getPageable().getPageSize(),
                    entities.hasNext() ,entities.hasPrevious()));
        }});
        return result;
    }
}
