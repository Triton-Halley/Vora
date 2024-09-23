package co.gharin.triton_cms_backend_service.services.repositories.categories;

import co.gharin.triton_cms_backend_service.entities.Category;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface ICategoryRepository extends JpaRepository<Category,Integer> {


    @Query("select c from Category c  where c.deleted != 1")
    Page<Category> findAllNotDeleted(Pageable pageable);

    @Query("select c from Category c  where c.deleted != 1")
    List<Category> findAllNotDeleted();

    @Query("select c from Category c where c.deleted!=1 and c.id =:integer")
    Optional<Category> findByIdNotDeleted(Integer integer);

    @Query("select c from Category c where  c.id =:integer and c.deleted =1")
    Optional<Category> findByIdAndDeleted(Integer integer);

    @Query("select c from Category c where c.name =:name")
    Optional<Category> findByNameNotDeleted(String name);

}
