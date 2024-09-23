package co.gharin.triton_cms_backend_service.entities.redis;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.redis.core.RedisHash;
import org.springframework.data.redis.core.index.Indexed;

import java.io.Serializable;

@RedisHash(timeToLive = 7200L)
@AllArgsConstructor
@NoArgsConstructor
@Data
public class ResetPassword implements Serializable {

    private String id;
    @Indexed
    private String email;

    @Indexed
    private String token ;

}
