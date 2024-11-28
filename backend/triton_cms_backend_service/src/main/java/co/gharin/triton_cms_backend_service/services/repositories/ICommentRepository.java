package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Comment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ICommentRepository extends JpaRepository<Comment, UUID> {


    @Query("select c from Comment c where c.id =:id and c.deleted !=1")
    Optional<Comment> findByIdAndNotDeleted(UUID id);

    @Query("select c from Comment c where c.id =:id and c.deleted =1")
    Optional<Comment> findByIdAndDeleted(UUID id);


    @Query("select c from Comment c where c.deleted !=1")
    Page<Comment> findAllNotDeleted(Pageable pageable);

    @Query("select c from Comment c where c.deleted =1")
    Page<Comment> findAllCommentsInTrash(Pageable pageable);

    @Query("select c from Comment c where c.status = 1 and c.deleted != 1")
    Page<Comment> findAllPublishCommentAndNotDeleted(Pageable pageable);

    @Query("select c from Comment c where c.status = 1 and c.deleted != 1 and c.article.id =:article_id")
    Page<Comment> findAllPublishCommentAndNotDeletedAndArticleId(Pageable pageable , UUID article_id);
}
