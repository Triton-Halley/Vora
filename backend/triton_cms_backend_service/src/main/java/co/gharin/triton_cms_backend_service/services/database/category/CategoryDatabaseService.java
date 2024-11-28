package co.gharin.triton_cms_backend_service.services.database.category;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCategoryRequest;
import co.gharin.triton_cms_backend_service.entities.Category;
import co.gharin.triton_cms_backend_service.entities.User;
import co.gharin.triton_cms_backend_service.exceptions.CategoryNotFoundException;
import co.gharin.triton_cms_backend_service.exceptions.DuplicateCategoryException;
import co.gharin.triton_cms_backend_service.services.repositories.categories.ICategoryRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class CategoryDatabaseService implements ICategoryDatabaseService{

    private final ICategoryRepository categoryRepository;

    public CategoryDatabaseService(ICategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Transactional(rollbackFor = Throwable.class)
    public Category createCategory(CreateCategoryRequest categoryRequest, User user) {
        var old_cat = categoryRepository.findByNameNotDeleted(categoryRequest.getName());
        if (old_cat.isPresent()) {
            throw new DuplicateCategoryException("Category exist with This name");
        }
        Category newCategory = new Category(UUID.randomUUID(), categoryRequest.getName(), categoryRequest.getDescription(),
                new Date().getTime(), new Date().getTime(), user, 0);

        return categoryRepository.save(newCategory);
    }

    @Transactional(rollbackFor = Throwable.class)
    public Page<Category> getCategoriesPerPage(Optional<Integer> page) {
        return categoryRepository.findAllNotDeleted(PageRequest.of(page.orElse(0), 8));
    }

    @Override
    public List<Category> getCategories() {
        return categoryRepository.findAllNotDeleted();
    }

    @Transactional(rollbackFor = Throwable.class)
    public Category getCategoryById(UUID category_id) {
        return categoryRepository.findByIdNotDeleted(category_id).orElseThrow();
    }

    @Transactional(rollbackFor = Throwable.class)
    public Category updateCategory(UUID category_id, CreateCategoryRequest categoryRequest) {
        var old_cat = categoryRepository.findByIdNotDeleted(category_id).orElseThrow();
        old_cat.setName(categoryRequest.getName());
        if (categoryRequest.getDescription() != null) {
            old_cat.setDescription(categoryRequest.getDescription());
        }
        old_cat.setUpdate_date(new Date().getTime());
        return categoryRepository.save(old_cat);
    }

    @Transactional(rollbackFor = Throwable.class)
    public void deleteCategory(UUID category_id) {
        categoryRepository.findByIdAndDeleted(category_id).orElseThrow();
        categoryRepository.deleteById(category_id);
    }

    @Transactional(rollbackFor = Throwable.class)
    public void moveCategoryToTrash(UUID category_id) {
        var old_cat = categoryRepository.findByIdNotDeleted(category_id).orElseThrow();
        old_cat.setDeleted(1);
        old_cat.setUpdate_date(new Date().getTime());
        categoryRepository.save(old_cat);
    }

    @Transactional(rollbackFor = Throwable.class)
    public Category getCategoryByName(String category_name){
        return  categoryRepository.findByNameNotDeleted(category_name).orElseThrow(()-> new CategoryNotFoundException("Category with name :" + category_name + " not Found"));
    }

    @Override
    public Category restoreCategoryFromTrash(UUID category_id) {
        var old_cat = categoryRepository.findByIdAndDeleted(category_id).orElseThrow();
        old_cat.setDeleted(0);
        old_cat.setUpdate_date(new Date().getTime());
        return categoryRepository.save(old_cat);
    }
}
