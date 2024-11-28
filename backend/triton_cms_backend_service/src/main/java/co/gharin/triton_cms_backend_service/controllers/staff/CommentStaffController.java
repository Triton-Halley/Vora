package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCommentRequest;
import co.gharin.triton_cms_backend_service.dto.requests.UpdateCommentRequest;
import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.comments.ICommentsDatabaseService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/comments/")
public class CommentStaffController {

    private final ICommentsDatabaseService commentsDatabaseService;
    private final IUtilityFunctionsService utilityFunctionsService;

    public CommentStaffController(ICommentsDatabaseService commentsDatabaseService, IUtilityFunctionsService utilityFunctionsService) {
        this.commentsDatabaseService = commentsDatabaseService;
        this.utilityFunctionsService = utilityFunctionsService;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createComment(@Valid @RequestBody CreateCommentRequest createCommentRequest){
        commentsDatabaseService.createComment(createCommentRequest);
        return ResponseEntity.ok(new ResponseWithMessage("comment.created.successfully"));
    }
    @GetMapping("/get-all")
    public ResponseEntity<?> getAllComment(@RequestParam(required = false)Optional<Integer> page){
        var comments = commentsDatabaseService.getCommentPerPage(page);
        var result = utilityFunctionsService.getPageDetail(comments);
        result.put("data" , comments.toList());
        return ResponseEntity.ok(result);
    }
    @GetMapping("/get-one")
    public ResponseEntity<?> getOneComment(@RequestParam UUID comment_id){
        var comment = commentsDatabaseService.getCommentByIdNotDeleted(comment_id);
        return ResponseEntity.ok(comment);
    }
    @GetMapping("/get-trash")
    public ResponseEntity<?> getAllCommentInTrash(@RequestParam(required = false) Optional<Integer> page){
        var commentsInTrash = commentsDatabaseService.getCommentInTrashPerPage(page);
        return ResponseEntity.ok(new DefaultResponse(commentsInTrash));
    }
    @PutMapping("/update")
    public ResponseEntity<?> updateComment(@Valid @RequestBody UpdateCommentRequest updateCommentRequest ,
                                           @RequestParam UUID comment_id){
        commentsDatabaseService.updateComment(comment_id,updateCommentRequest);
        return ResponseEntity.ok(new ResponseWithMessage("comment.status.updated.successfully"));
    }
    @PutMapping("/move-to-trash")
    public ResponseEntity<?> moveCommentToTrash(@RequestParam UUID comment_id ){
        commentsDatabaseService.moveCommentToTrash(comment_id);
        return ResponseEntity.ok(new ResponseWithMessage("comment.moved.to.trash.successfully"));
    }@PutMapping("/restore-from-trash")
    public ResponseEntity<?> RestoreCommentFromTrash(@RequestParam UUID comment_id){
        commentsDatabaseService.restoreCommentFromTrash(comment_id);
        return ResponseEntity.ok(new ResponseWithMessage("comment.restore.from.trash.successfully"));
    }
    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteComment(@RequestParam UUID comment_id){
        commentsDatabaseService.deleteComment(comment_id);
        return ResponseEntity.ok(new ResponseWithMessage("comment.deleted.from.trash.successfully"));
    }
}
