package co.gharin.triton_cms_backend_service.dto.requests.article;

import co.gharin.triton_cms_backend_service.dto.requests.CreateAttachment;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Data
public class CreateArticleRequest {

    @NotBlank
    private String title;

    @Max(value = 2,message = "the status value is higher than Maximum , max is 2")
    @Min(value = 0,message = "the status value is lower than Minimum , min is 0")
    private int status;

    private Integer readingTime;

    private String tags;

    @NotNull
    private String category;

    @NotNull
    private List<Map<String,Object>> content;

    private UUID coverImage_id;

    private String summery;

    private Map<String,Object> metatags;


}
