package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Article;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface IArticleRepository extends JpaRepository<Article , Integer> {


    @Query("select a from Article a where a.deleted!=1")
    Page<Article> findAllNotDeleted(Pageable pageable);

    @Query("select a from Article a where a.deleted!=1 and a.status=1")
    Page<Article> findAllNotDeletedAndPublished(Pageable pageable);

    @Query("select a from Article a where a.deleted!=1 and a.status=1")
    List<Article> findAllNotDeletedAndPublished();

    @Query("select a from Article a where a.deleted!=1 and a.category.name =:category and a.status=1")
    Page<Article> findAllNotDeletedByCategoryAndPublished(Pageable pageable , String category);

    @Query("select a from Article a where a.deleted!=1 and a.status =1 order by a.create_date desc ")
    List<Article> findLatestPublishedArticle(Pageable pageable);

    @Query("select a from Article a where a.deleted!=1 and a.id =:integer")
    Optional<Article> findByIdNotDeleted(Integer integer);

    @Query("select a from Article a where a.deleted!=1 and a.id =:integer and a.category.name =:category and a.status = 1")
    Optional<Article> findByIdAndCategoryAndNotDeletedAndPublished(Integer integer , String category);

    @Query("select count(a) from Article a where a.category.name =:category and a.status =1")
    Optional<Integer> getCountOfArticleOwnedByCategory(String category);

}
