package co.gharin.triton_cms_backend_service.dto.requests.article;


import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ArticleSitemapData {

    private String category;
    private int id;
    private long updated_date;

}
