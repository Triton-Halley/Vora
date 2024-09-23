package co.gharin.triton_cms_backend_service.dto.responses;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class LoginResponse {

    private String jwtToken;

    private String username;

    private String role;


}
