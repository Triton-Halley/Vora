package co.gharin.triton_cms_backend_service.services.database.comments;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCommentRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateCommentRequest;
import co.gharin.triton_cms_backend_service.entities.Comment;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;

public interface ICommentsDatabaseService {

    Comment createComment(CreateCommentRequest createCommentRequest);

    Page<Comment> getCommentPerPage(Optional<Integer> page);

    List<Comment> getCommentInTrashPerPage(Optional<Integer> page);

    List<Comment> getPublishCommentsPerPage(Optional<Integer> page);
    Page<Comment> getPublishCommentsPerPageByArticleId(int article_id , Optional<Integer> page);
    Comment getCommentByIdNotDeleted(int comment_id);

    Comment getCommentByIdDeleted(int comment_id);
    Comment updateComment(int comment_id,UpdateCommentRequest updateCommentRequest);

    Comment moveCommentToTrash(int comment_id);

    Comment restoreCommentFromTrash(int comment_id);

    void deleteComment(int comment_id);


}
