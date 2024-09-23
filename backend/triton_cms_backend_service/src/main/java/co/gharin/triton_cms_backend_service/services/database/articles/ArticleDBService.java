package co.gharin.triton_cms_backend_service.services.database.articles;

import co.gharin.triton_cms_backend_service.dto.requests.article.CreateArticleRequest;
import co.gharin.triton_cms_backend_service.dto.requests.article.UpdateArticleRequest;
import co.gharin.triton_cms_backend_service.entities.Article;
import co.gharin.triton_cms_backend_service.services.repositories.IArticleRepository;
import co.gharin.triton_cms_backend_service.services.database.category.CategoryDatabaseService;
import co.gharin.triton_cms_backend_service.services.database.attachments.AttachmentDBService;
import co.gharin.triton_cms_backend_service.services.utility.UtilityFunctions;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class ArticleDBService implements IArticleDBService {

    private final IArticleRepository articleRepository;
    private final CategoryDatabaseService categoryDatabaseService;
    private final UtilityFunctions utilityFunctions;
    private final AttachmentDBService attachmentDBService;

    public ArticleDBService(IArticleRepository articleRepository, CategoryDatabaseService categoryDatabaseService, UtilityFunctions utilityFunctions, AttachmentDBService attachmentDBService) {
        this.articleRepository = articleRepository;
        this.categoryDatabaseService = categoryDatabaseService;
        this.utilityFunctions = utilityFunctions;
        this.attachmentDBService = attachmentDBService;
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Article createArticle(CreateArticleRequest articleRequest, HttpServletRequest request) {
        Article newArticle = new Article();
        if (articleRequest.getCoverImage_id() != null && articleRequest.getCoverImage_id() > 0 ) {
            var attachment = attachmentDBService.getAttachmentByIdNotDeleted(articleRequest.getCoverImage_id());
            newArticle.setCoverImage(attachment);
        }
        var category = categoryDatabaseService.getCategoryByName(articleRequest.getCategory());
        newArticle.setTitle(articleRequest.getTitle());
        newArticle.setCategory(category);
        newArticle.setCreate_date(new Date().getTime());
        newArticle.setUpdate_date(new Date().getTime());
        newArticle.setDeleted(0);
        newArticle.setContent(articleRequest.getContent());
        newArticle.setStatus(articleRequest.getStatus());
        newArticle.setTags(articleRequest.getTags());
        newArticle.setReadingTime(articleRequest.getReadingTime());
        newArticle.setAuthor(utilityFunctions.getUserFromToken(request));
        newArticle.setSummery(articleRequest.getSummery());
        newArticle.setMetatags(articleRequest.getMetatags());
        return articleRepository.save(newArticle);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Page<Article> getArticlesPerPage(Optional<Integer> page) {
        return articleRepository.findAllNotDeleted(PageRequest.of(page.orElse(0), 8));
    }

    @Override
    public List<Article> getArticleSiteMapData() {
        return articleRepository.findAllNotDeletedAndPublished();
    }

    @Override
    public Page<Article> getPublishedArticlesPerPage(Optional<Integer> page , Optional<Integer> length) {
        return articleRepository.findAllNotDeletedAndPublished(PageRequest.of(page.orElse(0),length.orElse(8)));
    }

    @Override
    public Page<Article> getArticlesPerPageByCategory(Optional<Integer> page, String category_name , Optional<Integer> length) {
        return articleRepository.findAllNotDeletedByCategoryAndPublished(PageRequest.of(page.orElse(0),length.orElse(8)) , category_name);
    }

    @Override
    public Article getArticleByIdAndCategory(int article_id, String category_name) {
        return articleRepository.findByIdAndCategoryAndNotDeletedAndPublished(article_id , category_name).orElseThrow();
    }

    @Override
    public List<Article> getLatestPublishedArticles(Optional<Integer> length) {
        return articleRepository.findLatestPublishedArticle(PageRequest.of(0,length.orElse(8)));
    }

    @Override
    public Integer getCountOfArticleByCategory(String category_name) {
        return articleRepository.getCountOfArticleOwnedByCategory(category_name).orElseThrow();
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Article getArticleById(int article_id) {
        var article = articleRepository.findByIdNotDeleted(article_id).orElseThrow();

        if (article.getCoverImage()!= null && article.getCoverImage().getDeleted() == 1){
            article.setCoverImage(null);
        }


        return article;
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public Article updateArticle(int article_id, UpdateArticleRequest articleRequest, HttpServletRequest request) {
        var old_article = articleRepository.findByIdNotDeleted(article_id).orElseThrow();
        old_article.setAuthor(utilityFunctions.getUserFromToken(request));
        if (articleRequest.getCategory() != null) {
            var category = categoryDatabaseService.getCategoryByName(articleRequest.getCategory());
            old_article.setCategory(category);
        }
        if (articleRequest.getCoverImage_id() != null) {
            var attachment = attachmentDBService.getAttachmentByIdNotDeleted(articleRequest.getCoverImage_id());
            old_article.setCoverImage(attachment);
        }
        if (articleRequest.getContent() != null) {
            old_article.setContent(articleRequest.getContent());
        }
        if (articleRequest.getReadingTime() != null) {
            old_article.setReadingTime(articleRequest.getReadingTime());
        }
        if (articleRequest.getStatus() != null) {
            old_article.setStatus(articleRequest.getStatus());
        }
        if (articleRequest.getTitle() != null) {
            old_article.setTitle(articleRequest.getTitle());
        }
        if (articleRequest.getSummery() != null) {
            old_article.setSummery(articleRequest.getSummery());
        }
        if(articleRequest.getMetatags() != null){
            old_article.setMetatags(articleRequest.getMetatags());
        }
        if(articleRequest.getTags() != null)
            old_article.setTags(articleRequest.getTags());
        old_article.setUpdate_date(new Date().getTime());
        return articleRepository.save(old_article);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void moveArticleToTrash(int article_id) {
        var old_Article = articleRepository.findByIdNotDeleted(article_id).orElseThrow();
        old_Article.setDeleted(1);
        articleRepository.save(old_Article);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void restoreArticleFromTrash(int article_id) {
        var old_Article = articleRepository.findById(article_id).orElseThrow();
        old_Article.setDeleted(0);
        articleRepository.save(old_Article);
    }

    @Override
    @Transactional(rollbackFor = Throwable.class)
    public void deleteArticle(int article_id) {
        articleRepository.deleteById(article_id);
    }


}
