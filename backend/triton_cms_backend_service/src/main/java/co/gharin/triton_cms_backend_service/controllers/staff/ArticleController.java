package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.article.CreateArticleRequest;
import co.gharin.triton_cms_backend_service.dto.requests.article.UpdateArticleRequest;
import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.dto.responses.ResponseWithMessage;
import co.gharin.triton_cms_backend_service.services.database.articles.IArticleDBService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/articles")
public class ArticleController {

    private final IArticleDBService articleDBService;

    private final IUtilityFunctionsService utilityFunctionsService;
    public ArticleController(IArticleDBService articleDBService, IUtilityFunctionsService utilityFunctionsService) {
        this.articleDBService = articleDBService;
        this.utilityFunctionsService = utilityFunctionsService;
    }


    @PostMapping("/create")
    public ResponseEntity<?> createArticle(@Valid @RequestBody CreateArticleRequest createArticleRequest, HttpServletRequest request) {
        articleDBService.createArticle(createArticleRequest, request);
        return ResponseEntity.ok(new ResponseWithMessage("article.created.successfully"));
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getArticlesPerPage(@RequestParam(required = false) Optional<Integer> page) {
        var articlesPerPage = articleDBService.getArticlesPerPage(page);
        var result = utilityFunctionsService.getPageDetail(articlesPerPage);
        result.put("data",articlesPerPage.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("get-one")
    public ResponseEntity<?> getOneArticle(@RequestParam UUID article_id) {
        var article = articleDBService.getArticleById(article_id);
        return ResponseEntity.ok(article);

    }

    @PutMapping("/update")
    public ResponseEntity<ResponseWithMessage> updateArticle(@RequestParam UUID article_id,
                                                         @Valid @RequestBody UpdateArticleRequest updateArticleRequest,
                                                         HttpServletRequest request) {
        articleDBService.updateArticle(article_id, updateArticleRequest, request);
        return ResponseEntity.ok(new ResponseWithMessage("article.updated.successfully"));
    }

    @PutMapping("/move-to-trash")
    public ResponseEntity<ResponseWithMessage> moveToTrash(@RequestParam UUID article_id) {
        articleDBService.moveArticleToTrash(article_id);
        return ResponseEntity.ok(new ResponseWithMessage("article.moved.to.trash.successfully"));
    }


    @PutMapping("/restore-from-trash")
    public ResponseEntity<ResponseWithMessage> restoreFromTrash(@RequestParam UUID article_id) {
        articleDBService.restoreArticleFromTrash(article_id);
        return ResponseEntity.ok(new ResponseWithMessage("article.restore.from.trash.successfully"));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<ResponseWithMessage> deleteArticle(@RequestParam UUID article_id) {
        articleDBService.deleteArticle(article_id);
        return ResponseEntity.ok(new ResponseWithMessage("article.deleted.from.trash.successfully"));
    }

}
