package co.gharin.triton_cms_backend_service.entities.redis;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.redis.core.RedisHash;
import org.springframework.data.redis.core.index.Indexed;

@Data
@AllArgsConstructor
@NoArgsConstructor
@RedisHash("authentication")
public class Authentication {

    private String id;

    @Indexed
    private String email;

    @Indexed
    private String token;
}
