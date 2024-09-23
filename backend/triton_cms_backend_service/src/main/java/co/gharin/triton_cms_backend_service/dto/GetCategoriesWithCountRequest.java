package co.gharin.triton_cms_backend_service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetCategoriesWithCountRequest {
    private int count;

    private String categoryName;
}
