package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Category;
import co.gharin.triton_cms_backend_service.entities.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface IUserRepository extends JpaRepository<User,Integer> {
    @Query("select u from User  u where u.email =:email and  u.deleted!=1")
    Optional<User> findByEmailNotDeleted(String email);
    @Query("select u from User  u where u.email =:email")
    Optional<User> findByEmail(String email);
    @Query("select u from User u  where u.deleted != 1")
    Page<User> findAllNotDeleted(Pageable pageable);

    @Query("select u from User u where u.deleted!=1 and u.id =:integer")
    Optional<User> findByIdNotDeleted(Integer integer);

    @Query("select u from User u where u.deleted=1 and u.id =:integer")
    Optional<User> findByIdAndDeleted(Integer integer);
}
