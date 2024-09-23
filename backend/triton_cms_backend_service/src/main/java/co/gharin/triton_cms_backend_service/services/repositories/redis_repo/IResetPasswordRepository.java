package co.gharin.triton_cms_backend_service.services.repositories.redis_repo;

import co.gharin.triton_cms_backend_service.entities.redis.ResetPassword;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface IResetPasswordRepository extends CrudRepository<ResetPassword,String> {

    Optional<ResetPassword> findByToken(String token);
}
