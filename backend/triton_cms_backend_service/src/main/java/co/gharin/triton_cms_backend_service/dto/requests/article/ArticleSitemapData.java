package co.gharin.triton_cms_backend_service.dto.requests.article;


import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.UUID;

@Data
@AllArgsConstructor
public class ArticleSitemapData {

    private String category;
    private UUID id;
    private long updated_date;

}
