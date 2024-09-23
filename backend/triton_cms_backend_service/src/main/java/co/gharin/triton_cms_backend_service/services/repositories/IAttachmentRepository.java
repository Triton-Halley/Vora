package co.gharin.triton_cms_backend_service.services.repositories;

import co.gharin.triton_cms_backend_service.entities.Attachment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
@Repository
public interface IAttachmentRepository extends JpaRepository<Attachment, Integer> {


    @Query("select attachment from Attachment attachment where attachment.id =:integer and attachment.deleted !=1")
    Optional<Attachment> findByIdNotDeleted(Integer integer);

    @Query("select attachment from  Attachment  attachment where attachment.deleted !=1")
    Page<Attachment> findAllNotDeletedPageable(Pageable pageable);

    @Query("select attachment from Attachment attachment where attachment.id =:integer and attachment.deleted =1")
    Optional<Attachment> findByIdDeleted(Integer integer);

    @Modifying
    @Query("update Article a set a.coverImage = null where a.coverImage.id =:attachmentId")
    void unlinkAttachmentFromArticle(@Param("attachmentId") Integer attachmentId);
}
