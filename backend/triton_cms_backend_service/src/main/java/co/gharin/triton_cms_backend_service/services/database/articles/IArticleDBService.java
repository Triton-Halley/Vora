package co.gharin.triton_cms_backend_service.services.database.articles;

import co.gharin.triton_cms_backend_service.dto.requests.article.CreateArticleRequest;
import co.gharin.triton_cms_backend_service.dto.requests.article.UpdateArticleRequest;
import co.gharin.triton_cms_backend_service.entities.Article;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;

public interface IArticleDBService {

    Article createArticle(CreateArticleRequest articleRequest, HttpServletRequest request);

    Page<Article> getArticlesPerPage(Optional<Integer> page);

    List<Article> getArticleSiteMapData();

    Page<Article> getPublishedArticlesPerPage(Optional<Integer> page , Optional<Integer> length);

    Page<Article> getArticlesPerPageByCategory(Optional<Integer> page , String category_name ,Optional<Integer> length);

    Article getArticleByIdAndCategory(int article_id , String category_name);

    List<Article> getLatestPublishedArticles(Optional<Integer> length);

    Integer getCountOfArticleByCategory(String category_name);

    Article getArticleById(int article_id);

    Article updateArticle(int article_id , UpdateArticleRequest articleRequest, HttpServletRequest request);

    void moveArticleToTrash(int article_id);

    void restoreArticleFromTrash(int article_id);

    void deleteArticle(int article_id);
}
