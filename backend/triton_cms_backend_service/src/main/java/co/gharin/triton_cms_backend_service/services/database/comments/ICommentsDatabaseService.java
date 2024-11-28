package co.gharin.triton_cms_backend_service.services.database.comments;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCommentRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateCommentRequest;
import co.gharin.triton_cms_backend_service.entities.Comment;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ICommentsDatabaseService {

    Comment createComment(CreateCommentRequest createCommentRequest);

    Page<Comment> getCommentPerPage(Optional<Integer> page);

    List<Comment> getCommentInTrashPerPage(Optional<Integer> page);

    List<Comment> getPublishCommentsPerPage(Optional<Integer> page);
    Page<Comment> getPublishCommentsPerPageByArticleId(UUID article_id , Optional<Integer> page);
    Comment getCommentByIdNotDeleted(UUID comment_id);

    Comment getCommentByIdDeleted(UUID comment_id);
    Comment updateComment(UUID comment_id,UpdateCommentRequest updateCommentRequest);

    Comment moveCommentToTrash(UUID comment_id);

    Comment restoreCommentFromTrash(UUID comment_id);

    void deleteComment(UUID comment_id);


}
