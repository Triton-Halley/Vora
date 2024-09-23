package co.gharin.triton_cms_backend_service.services.repositories.redis_repo;

import co.gharin.triton_cms_backend_service.entities.redis.Authentication;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface IAuthenticationRepository extends CrudRepository<Authentication , String> {
    Optional<Authentication> findByToken(String token);
}
