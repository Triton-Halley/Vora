package co.gharin.triton_cms_backend_service.dto.requests.article;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Null;
import lombok.Data;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Data
public class UpdateArticleRequest {

    private String title;

    @Max(value = 2,message = "the status value is higher than Maximum , max is 2")
    @Min(value = 0,message = "the status value is lower than Minimum , min is 0")
    private Integer status;

    private Integer readingTime;

    private String tags;

    private String category;

    private List<Map<String,Object>> content;

    private UUID coverImage_id;

    private String summery;

    private Map<String , Object> metatags;
}
