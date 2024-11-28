package co.gharin.triton_cms_backend_service.services.database.category;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCategoryRequest;
import co.gharin.triton_cms_backend_service.entities.Category;
import co.gharin.triton_cms_backend_service.entities.User;
import org.springframework.data.domain.Page;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ICategoryDatabaseService {

    Category createCategory(CreateCategoryRequest categoryRequest, User user);

    Page<Category> getCategoriesPerPage(Optional<Integer> page);

    List<Category> getCategories();

    Category getCategoryById(UUID category_id);

    Category updateCategory(UUID category_id, CreateCategoryRequest categoryRequest);

    void deleteCategory(UUID category_id);

    void moveCategoryToTrash(UUID category_id);

    Category getCategoryByName(String category_name);

    Category restoreCategoryFromTrash(UUID category_id);

}
