package co.gharin.triton_cms_backend_service.services.database.comments;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCommentRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateCommentRequest;
import co.gharin.triton_cms_backend_service.entities.Comment;
import co.gharin.triton_cms_backend_service.services.repositories.ICommentRepository;
import co.gharin.triton_cms_backend_service.services.database.articles.IArticleDBService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class CommentsDatabaseService implements ICommentsDatabaseService{

    private final ICommentRepository commentRepository;

    private final IArticleDBService articleDBService;

    public CommentsDatabaseService(ICommentRepository commentRepository, IArticleDBService articleDBService) {
        this.commentRepository = commentRepository;
        this.articleDBService = articleDBService;
    }


    @Override
    public Comment createComment(CreateCommentRequest createCommentRequest) {
        var article = articleDBService.getArticleById(createCommentRequest.getArticle_id());
        var newComment = new Comment(UUID.randomUUID(),createCommentRequest.getUsername(), createCommentRequest.getEmail(),
                createCommentRequest.getComment() ,0 ,new Date().getTime(),new Date().getTime(),article,0);
        return commentRepository.save(newComment);
    }

    @Override
    public Page<Comment> getCommentPerPage(Optional<Integer> page) {
        return commentRepository.findAllNotDeleted(PageRequest.of(page.orElse(0) ,8));
    }

    @Override
    public List<Comment> getCommentInTrashPerPage(Optional<Integer> page) {
        return commentRepository.findAllCommentsInTrash(PageRequest.of(page.orElse(0),8)).toList();
    }

    @Override
    public List<Comment> getPublishCommentsPerPage(Optional<Integer> page) {
        return commentRepository.findAllPublishCommentAndNotDeleted(PageRequest.of(page.orElse(0),8)).toList();
    }

    @Override
    public Page<Comment> getPublishCommentsPerPageByArticleId(UUID article_id, Optional<Integer> page) {
        return commentRepository.findAllPublishCommentAndNotDeletedAndArticleId(
                PageRequest.of(page.orElse(0),8) , article_id);
    }

    @Override
    public Comment getCommentByIdNotDeleted(UUID comment_id) {
        return commentRepository.findByIdAndNotDeleted(comment_id).orElseThrow();
    }

    @Override
    public Comment getCommentByIdDeleted(UUID comment_id) {
        return commentRepository.findByIdAndDeleted(comment_id).orElseThrow();
    }

    @Override
    public Comment updateComment(UUID comment_id,UpdateCommentRequest updateCommentRequest) {
        var old_comment = commentRepository.findByIdAndNotDeleted(comment_id).orElseThrow();
        if(updateCommentRequest.getStatus() != null){
            old_comment.setStatus(updateCommentRequest.getStatus());
        }
        old_comment.setUpdate_date(new Date().getTime());
        return commentRepository.save(old_comment);
    }

    @Override
    public Comment moveCommentToTrash(UUID comment_id) {
        var old_comment = commentRepository.findByIdAndNotDeleted(comment_id).orElseThrow();
        old_comment.setDeleted(1);
        old_comment.setUpdate_date(new Date().getTime());
        return commentRepository.save(old_comment);
    }

    @Override
    public Comment restoreCommentFromTrash(UUID comment_id) {
        var old_comment = commentRepository.findByIdAndDeleted(comment_id).orElseThrow();
        old_comment.setDeleted(0);
        old_comment.setUpdate_date(new Date().getTime());
        return commentRepository.save(old_comment);
    }

    @Override
    public void deleteComment(UUID comment_id) {
        var old_comment = commentRepository.findByIdAndDeleted(comment_id).orElseThrow();
        commentRepository.delete(old_comment);
    }
}
