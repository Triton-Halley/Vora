package co.gharin.triton_cms_backend_service.services.utility;

import co.gharin.triton_cms_backend_service.entities.User;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.data.domain.Page;

import java.util.Map;

public interface IUtilityFunctionsService {
    User getUserFromToken(HttpServletRequest request);

    Map<String , Object> getPageDetail(Page<?> entities);
}
