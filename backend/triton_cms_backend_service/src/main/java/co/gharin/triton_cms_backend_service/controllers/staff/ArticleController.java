package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.article.CreateArticleRequest;
import co.gharin.triton_cms_backend_service.dto.requests.article.UpdateArticleRequest;
import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.dto.responses.PageDetail;
import co.gharin.triton_cms_backend_service.services.database.articles.IArticleDBService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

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
    public void createArticle(@Valid @RequestBody CreateArticleRequest createArticleRequest, HttpServletRequest request) {
        articleDBService.createArticle(createArticleRequest, request);
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getArticlesPerPage(@RequestParam(required = false) Optional<Integer> page) {
        var articlesPerPage = articleDBService.getArticlesPerPage(page);
        var result = utilityFunctionsService.getPageDetail(articlesPerPage);
        result.put("data",articlesPerPage.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("get-one")
    public ResponseEntity<?> getOneArticle(@RequestParam(required = true) int article_id) {
        var article = articleDBService.getArticleById(article_id);
        return ResponseEntity.ok(article);

    }

    @PutMapping("/update")
    public ResponseEntity<DefaultResponse> updateArticle(@RequestParam(required = true) int article_id,
                                                         @Valid @RequestBody UpdateArticleRequest updateArticleRequest,
                                                         HttpServletRequest request) {
        var updated_Article = articleDBService.updateArticle(article_id, updateArticleRequest, request);
        return ResponseEntity.ok(new DefaultResponse(updated_Article));
    }

    @PutMapping("/move-to-trash")
    public ResponseEntity<?> moveToTrash(@RequestParam(required = true) int article_id) {
        articleDBService.moveArticleToTrash(article_id);
        return ResponseEntity.ok(null);
    }


    @PutMapping("/restore-from-trash")
    public ResponseEntity<?> restoreFromTrash(@RequestParam(required = true) int article_id) {
        articleDBService.restoreArticleFromTrash(article_id);
        return ResponseEntity.ok(null);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteArticle(@RequestParam(required = true) int article_id) {
        articleDBService.deleteArticle(article_id);
        return ResponseEntity.ok(null);
    }

}
