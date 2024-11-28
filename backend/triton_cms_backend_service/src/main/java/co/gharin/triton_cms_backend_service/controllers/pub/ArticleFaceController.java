package co.gharin.triton_cms_backend_service.controllers.pub;

import co.gharin.triton_cms_backend_service.dto.GetCategoriesWithCountRequest;
import co.gharin.triton_cms_backend_service.dto.requests.article.ArticleSitemapData;
import co.gharin.triton_cms_backend_service.dto.responses.DefaultResponse;
import co.gharin.triton_cms_backend_service.dto.responses.GetArticleResponseDTO;
import co.gharin.triton_cms_backend_service.entities.Article;
import co.gharin.triton_cms_backend_service.entities.Category;
import co.gharin.triton_cms_backend_service.services.database.articles.IArticleDBService;
import co.gharin.triton_cms_backend_service.services.database.category.ICategoryDatabaseService;
import co.gharin.triton_cms_backend_service.services.utility.UtilityFunctions;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/interface/articles/")
@Slf4j
public class ArticleFaceController {

    private final IArticleDBService articleDBService;

    private final ICategoryDatabaseService categoryDatabaseService;

    private final UtilityFunctions utilityFunctions;
    public ArticleFaceController(IArticleDBService articleDBService, ICategoryDatabaseService categoryDatabaseService, UtilityFunctions utilityFunctions) {
        this.articleDBService = articleDBService;
        this.categoryDatabaseService = categoryDatabaseService;
        this.utilityFunctions = utilityFunctions;
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getArticlesPerPage(@RequestParam(required = false) Optional<Integer> page , @RequestParam(required = false) String category_name ,
                                                @RequestParam(required = false) Optional<Integer> length){
        Page<Article> data ;

        if(category_name !=null){
            data = articleDBService.getArticlesPerPageByCategory(page,category_name,length);
        }else{
            data = articleDBService.getPublishedArticlesPerPage(page ,length);
        }

        var result = utilityFunctions.getPageDetail(data);
        result.put("data",data.toList());
        return  ResponseEntity.ok(result);
    }
    @GetMapping("/get-latest-articles")
    public ResponseEntity<?> getLatestArticles(@RequestParam Optional<Integer> length){
        var articles = articleDBService.getLatestPublishedArticles(length);
        return  ResponseEntity.ok(new DefaultResponse(articles));
    }

    @GetMapping("/get-categories")
    public ResponseEntity<?> getCategories(){
        var categories  = categoryDatabaseService.getCategories();
        List<GetCategoriesWithCountRequest> categoriesWithCount = new ArrayList<>();
        categories.forEach(category -> {
            var count = articleDBService.getCountOfArticleByCategory(category.getName());
            if(count>0){
            categoriesWithCount.add(new GetCategoriesWithCountRequest(count,category.getName()));
            }
        });

        return ResponseEntity.ok(new DefaultResponse(categoriesWithCount));
    }

    @GetMapping("/get-one")
    public ResponseEntity<?> getOneArticle(@RequestParam(required = true) UUID article_id , @RequestParam(required = true) String category_name) {
        var article = articleDBService.getArticleByIdAndCategory(article_id , category_name);
        var recommended_article = articleDBService.getArticlesPerPageByCategory(Optional.empty(),
                article.getCategory().getName() , Optional.of(3)).toList();
        GetArticleResponseDTO articleDTO = GetArticleResponseDTO.builder()
                .id(article.getId())
                .title(article.getTitle())
                .coverImage(article.getCoverImage())
                .author(GetArticleResponseDTO.GetUserResponseDTO.builder()
                        .name(article.getAuthor().getName())
                        .role(article.getAuthor().getRole()).build())
                .category(article.getCategory().getName())
                .readingTime(article.getReadingTime())
                .content(article.getContent())
                .metatags(article.getMetatags())
                .tags(article.getTags())
                .update_date(article.getUpdate_date())
                .comments(article.getComments().stream().map(comment ->
                        GetArticleResponseDTO.GetCommentResponseDTO.builder()
                                .username(comment.getUsername())
                                .email(comment.getEmail())
                                .create_date(comment.getCreate_date())
                                .comment(comment.getComment())
                                .build()).toList())
                .summery(article.getSummery())
                .recommendedArticles(recommended_article.stream().map(rec_article ->
                        GetArticleResponseDTO.GetRecommendedArticle.builder()
                                .id(rec_article.getId())
                                .title(rec_article.getTitle())
                                .coverImage(rec_article.getCoverImage())
                                .author(GetArticleResponseDTO.GetUserResponseDTO.builder()
                                        .name(rec_article.getAuthor().getName())
                                        .role(rec_article.getAuthor().getRole()).build())
                                .category(rec_article.getCategory().getName())
                                .readingTime(rec_article.getReadingTime())
                                .tags(rec_article.getTags())
                                .summery(rec_article.getSummery())
                                .build()
                                ).toList())
                .build();
        return ResponseEntity.ok(articleDTO);

    }

    @GetMapping("/get-article-sitemap")
    public ResponseEntity<?> getArticleSitemap(){
        var articles = articleDBService.getArticleSiteMapData();
        var sitemap = articles.stream().map((article -> new ArticleSitemapData(article.getCategory().getName() , article.getId() , article.getUpdate_date())));
        return ResponseEntity.ok(new DefaultResponse(sitemap));
    }

    @GetMapping("/get-article-metadata")
    public ResponseEntity<?> getArticleMetaData(@RequestParam UUID article_id,@RequestParam String category_name){
        var article = articleDBService.getArticleByIdAndCategory(article_id , category_name);
        return ResponseEntity.ok(article.getMetatags());
    }

    @GetMapping("/get-categories-name")
    public ResponseEntity<?> getCategoriesName(){
        var categories = categoryDatabaseService.getCategories();
        var categories_name = categories.stream().map(Category::getName);
        return ResponseEntity.ok(new DefaultResponse(categories_name));
    }
}
