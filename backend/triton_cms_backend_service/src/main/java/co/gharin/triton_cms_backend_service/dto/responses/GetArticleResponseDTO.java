package co.gharin.triton_cms_backend_service.dto.responses;


import co.gharin.triton_cms_backend_service.entities.Attachment;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetArticleResponseDTO {

    private UUID id;

    private String title;

    private Attachment coverImage;

    private GetUserResponseDTO author;

    private String category;

    private int readingTime;

    private List<Map<String,Object>> content;

    private Map<String,Object> metatags;

    private String tags;

    private long update_date;

    private List<GetCommentResponseDTO> comments;

    private String summery;

    private List<GetRecommendedArticle> recommendedArticles;
    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    @Builder
    public static class GetUserResponseDTO {
        private String name;

        private String role;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    @Builder
    public static class GetCommentResponseDTO {
        private String username;

        private String email;

        private String comment;

        private long create_date;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    @Builder
    public static class GetRecommendedArticle {
        private UUID id;

        private String title;

        private Attachment coverImage;

        private GetUserResponseDTO author;

        private String category;

        private int readingTime;

        private String tags;

        private String summery;
    }

}

