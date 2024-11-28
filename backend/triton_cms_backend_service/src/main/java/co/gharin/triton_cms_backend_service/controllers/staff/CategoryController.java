package co.gharin.triton_cms_backend_service.controllers.staff;

import co.gharin.triton_cms_backend_service.dto.requests.CreateCategoryRequest;
import co.gharin.triton_cms_backend_service.entities.User;
import co.gharin.triton_cms_backend_service.jwt.JwtUtils;
import co.gharin.triton_cms_backend_service.services.database.users.UserDatabaseService;
import co.gharin.triton_cms_backend_service.services.database.category.ICategoryDatabaseService;
import co.gharin.triton_cms_backend_service.services.utility.IUtilityFunctionsService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff/categories")
public class CategoryController {


    private final ICategoryDatabaseService categoryDatabaseService;

    private final IUtilityFunctionsService utilityFunctionsService;

    private final JwtUtils jwtUtils;

    private final UserDatabaseService userDatabaseService;
    public CategoryController(ICategoryDatabaseService categoryDatabaseService, IUtilityFunctionsService utilityFunctionsService, JwtUtils jwtUtils, UserDatabaseService userDatabaseService) {
        this.categoryDatabaseService = categoryDatabaseService;
        this.utilityFunctionsService = utilityFunctionsService;
        this.jwtUtils = jwtUtils;
        this.userDatabaseService = userDatabaseService;
    }
    @PostMapping("/create")
    public ResponseEntity<?> createCategory(@Valid @RequestBody CreateCategoryRequest createCategoryRequest , HttpServletRequest request){

        String tokenJWT = jwtUtils.getJwtFromCookie(request);
        String email = jwtUtils.getEmailFromJwtToken(tokenJWT);

        User user = userDatabaseService.getUserByEmail(email);

        var new_cat = categoryDatabaseService.createCategory(createCategoryRequest , user);

        return ResponseEntity.ok().body(new_cat);
    }

    @GetMapping("/get-all")
    public ResponseEntity<?> getAll(@RequestParam(required = false) Optional<Integer> page){
        var categoriesPerPage = categoryDatabaseService.getCategoriesPerPage(page);
        var result = utilityFunctionsService.getPageDetail(categoriesPerPage);
        result.put("data",categoriesPerPage.toList());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/get-one")
    public ResponseEntity<?> getOne(@RequestParam UUID category_id){
        var category = categoryDatabaseService.getCategoryById(category_id);

        return ResponseEntity.ok(category);
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateCategory(@RequestParam UUID category_id ,
                                            @Valid @RequestBody CreateCategoryRequest category){
        var updated_cat = categoryDatabaseService.updateCategory(category_id, category);

        return ResponseEntity.ok(updated_cat);
    }

    @PutMapping("/move-to-trash")
    public void moveCategoryToTrash(@RequestParam UUID category_id){
        categoryDatabaseService.moveCategoryToTrash(category_id);
    }

    @PutMapping("/restore-from-trash")
    public ResponseEntity<?> restoreCategoryFromTrash(@RequestParam UUID category_id){
        var category = categoryDatabaseService.restoreCategoryFromTrash(category_id);
        return ResponseEntity.ok(category);
    }

    @DeleteMapping("/delete")
    public void deleteCategory(@RequestParam UUID category_id){
        categoryDatabaseService.deleteCategory(category_id);
    }

}
