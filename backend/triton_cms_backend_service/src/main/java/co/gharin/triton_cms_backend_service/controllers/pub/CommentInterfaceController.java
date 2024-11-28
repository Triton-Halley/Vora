package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCommentRequest;
import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.services.database.comments.ICommentsDatabaseService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/interface/comments/")
public class CommentInterfaceController {

    private final ICommentsDatabaseService commentsDatabaseService;
    private final IUtilityFunctionsService utilityFunctionsService;
    public CommentInterfaceController(ICommentsDatabaseService commentsDatabaseService, IUtilityFunctionsService utilityFunctionsService) {
        this.commentsDatabaseService = commentsDatabaseService;
        this.utilityFunctionsService = utilityFunctionsService;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createComment(@Valid @RequestBody CreateCommentRequest createCommentRequest){
        commentsDatabaseService.createComment(createCommentRequest);
        return ResponseEntity.ok(null);
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getAllComment(@RequestParam(required = false)Optional<Integer> page , @RequestParam UUID article_id)
    {
        var publishComments = commentsDatabaseService.getPublishCommentsPerPageByArticleId(article_id,page);
        var result = utilityFunctionsService.getPageDetail(publishComments);
        result.put("data",publishComments.toList());
        return ResponseEntity.ok(result);
    }
}
